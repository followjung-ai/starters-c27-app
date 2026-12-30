/**
 * ĐỀ CHUẨN 100% TỪ SÁCH GỐC: Succeed in Starters – Practice Test 1
 * - Audio MP3 gốc: audio/succeed_t1_L_p1.mp3 .. p4.mp3 (cắt đúng mốc start -> end bằng faster-whisper)
 * - Script & Đáp án: 100% từ succeed in starters key_.pdf (trang 3, 4, 19, 27)
 * - Ảnh minh họa 2D: images/scenes/succeed_t1_L_p1.png & succeed_t1_L_p4.png
 */
window.SUCCEED_TEST_1 = {
  id: "SUCCEED_T1",
  series: "Succeed in Starters (8 Practice Tests)",
  seriesKey: "succeed",
  name: "Succeed in Starters – Test 1 (Chuẩn 100% Audio gốc)",
  subtitle: "2 Bước có khóa mở (Nghe câu lẻ → Nối dây/Tô màu 2D) • Đúng 100% MP3 & Đáp án gốc",
  badge: "⭐ Chuẩn MP3 gốc + 2 Bước",
  listening: {
    parts: [
      // ==================== PART 1 ====================
      {
        part: 1,
        title: "Part 1: Listen and draw lines (Phố có 7 bạn nhỏ)",
        instruction: "Bước 1: Nghe hiểu từng câu thoại ngắn từ MP3 gốc. Qua Bước 1 (≥80%) sẽ mở khóa tranh 2D để nối tên!",
        audioUrl: "audio/succeed_t1_L_p1.mp3",
        sceneKey: "succeed_t1_L_p1",
        idPrefix: "ST1_L1",
        fallbackSpeech: "This is Alice, she is wearing a red dress and brown boots. Jill is sitting next to Alice reading a book. Tom is sitting next to the dog. Dan is the boy with the skateboard wearing a hat. Matt has got black hair and he is running.",
        step1Clips: [
          {
            id: "ST1_L1_C1",
            start: 86.7, end: 99.6,
            scriptEn: "Who's the girl in the **brown boots**? Is she wearing a **red dress**? Yes, she is. This is **Alice**.",
            optionsVi: [
              "Alice là cô bé mặc váy đỏ và đi bốt màu nâu",
              "Alice đang ngồi đọc sách trên đường",
              "Alice đang chơi bóng đá với chú chó"
            ],
            answerVi: "Alice là cô bé mặc váy đỏ và đi bốt màu nâu"
          },
          {
            id: "ST1_L1_C2",
            start: 103.4, end: 112.0,
            scriptEn: "And the girl **next to Alice** is **Jill**. Is Jill **reading a book**? Yes, she loves reading.",
            optionsVi: [
              "Jill đang chạy bộ trên vỉa hè",
              "Jill là cô bé ngồi cạnh Alice và đang đọc sách",
              "Jill đang đi ván trượt màu đỏ"
            ],
            answerVi: "Jill là cô bé ngồi cạnh Alice và đang đọc sách"
          },
          {
            id: "ST1_L1_C3",
            start: 121.8, end: 132.5,
            scriptEn: "Yes, that's **Tom's dog**. Is **Tom** **sitting next to the dog**? Yes, that's right, he's looking at him.",
            optionsVi: [
              "Tom đang đá quả bóng màu trắng đen",
              "Tom đang đội mũ xanh lá cây",
              "Tom đang ngồi cạnh chú chó và nhìn nó"
            ],
            answerVi: "Tom đang ngồi cạnh chú chó và nhìn nó"
          },
          {
            id: "ST1_L1_C4",
            start: 137.1, end: 150.5,
            scriptEn: "Who's the boy with the **skateboard**? Is this boy **wearing a hat**? Yes. That's my friend **Dan**.",
            optionsVi: [
              "Dan là cậu bé đội mũ và đang đi ván trượt",
              "Dan là cậu bé tóc đen đang chạy",
              "Dan đang ngồi đọc sách cạnh Alice"
            ],
            answerVi: "Dan là cậu bé đội mũ và đang đi ván trượt"
          },
          {
            id: "ST1_L1_C5",
            start: 155.7, end: 171.2,
            scriptEn: "And what's that boy's name? He's **running**. Oh, he's got **black hair**. His name's **Matt**.",
            optionsVi: [
              "Matt là cậu bé tóc nâu đang ngồi",
              "Matt là cậu bé tóc đen đang chạy",
              "Matt là cậu bé đang đá bóng"
            ],
            answerVi: "Matt là cậu bé tóc đen đang chạy"
          }
        ],
        questions: [
          { id: "ST1_L1_1", type: "svg_match", audioSegment: { start: 80.5, end: 99.8 }, prompt: "Câu 1: Nối tên cho điểm **số 1** trên tranh", script: "Who's the girl in the **brown boots**? Is she wearing a **red dress**? Yes. This is **Alice**.", answer: "Alice" },
          { id: "ST1_L1_2", type: "svg_match", audioSegment: { start: 103.4, end: 114.0 }, prompt: "Câu 2: Nối tên cho điểm **số 2** trên tranh", script: "And the girl **next to Alice** is **Jill**. Is Jill **reading a book**? Yes, she loves reading.", answer: "Jill" },
          { id: "ST1_L1_3", type: "svg_match", audioSegment: { start: 119.2, end: 133.0 }, prompt: "Câu 3: Nối tên cho điểm **số 3** trên tranh", script: "Yes, that's **Tom's dog**. Is **Tom sitting next to the dog**? Yes, that's right.", answer: "Tom" },
          { id: "ST1_L1_4", type: "svg_match", audioSegment: { start: 137.1, end: 151.0 }, prompt: "Câu 4: Nối tên cho điểm **số 4** trên tranh", script: "Who's the boy with the **skateboard**? Wearing a **hat**? Yes, that's my friend **Dan**.", answer: "Dan" },
          { id: "ST1_L1_5", type: "svg_match", audioSegment: { start: 155.7, end: 171.5 }, prompt: "Câu 5: Nối tên cho điểm **số 5** trên tranh", script: "He's **running**. He's got **black hair**. His name's **Matt**.", answer: "Matt" }
        ]
      },

      // ==================== PART 2 ====================
      {
        part: 2,
        title: "Part 2: Listen and write a name or a number (Tom & robot Alex)",
        instruction: "Bước 1: Nghe hiểu từng câu hỏi về robot Alex và gia đình Tom. Qua Bước 1 sẽ mở khóa Bước 2 để điền tên & số!",
        audioUrl: "audio/succeed_t1_L_p2.mp3",
        fallbackSpeech: "Question 1: Alex is three years old. Question 2: Tom's sister is Lucy, L U C Y. Question 3: Tom has eight friends at school. Question 4: Alex's friend is Sue, S U E. Question 5: Alex can write fifteen numbers.",
        step1Clips: [
          {
            id: "ST1_L2_C1",
            start: 49.0, end: 62.5,
            scriptEn: "And **how old** is your robot? He's **three** years old. Sorry, how old is Alex? **Three**.",
            optionsVi: ["Con robot Alex 3 tuổi", "Con robot Alex 10 tuổi", "Con robot Alex 8 tuổi"],
            answerVi: "Con robot Alex 3 tuổi"
          },
          {
            id: "ST1_L2_C2",
            start: 69.5, end: 82.0,
            isNameSpelling: true,
            spellWord: "Lucy",
            scriptEn: "Have you got a sister? Yes. Her name is **Lucy**. Is that **L - U - C - Y**? That's right.",
            optionsVi: ["Chị/em gái của Tom tên là Lucy", "Chị/em gái của Tom tên là Sue", "Chị/em gái của Tom tên là Alex"],
            answerVi: "Chị/em gái của Tom tên là Lucy"
          },
          {
            id: "ST1_L2_C3",
            start: 90.0, end: 103.5,
            scriptEn: "Have you got many friends at school? Yes, lots. I have **eight** friends. **Eight**! That is a lot.",
            optionsVi: ["Tom có 15 người bạn ở trường", "Tom có 8 người bạn ở trường", "Tom có 3 người bạn ở trường"],
            answerVi: "Tom có 8 người bạn ở trường"
          },
          {
            id: "ST1_L2_C4",
            start: 112.5, end: 131.5,
            isNameSpelling: true,
            spellWord: "Sue",
            scriptEn: "Has Alex got a friend? Yes. His friend's name is **Sue**. How do you spell that? **S - U - E**.",
            optionsVi: ["Bạn của robot Alex tên là Tom", "Bạn của robot Alex tên là Lucy", "Bạn của robot Alex tên là Sue"],
            answerVi: "Bạn của robot Alex tên là Sue"
          },
          {
            id: "ST1_L2_C5",
            start: 136.0, end: 154.0,
            scriptEn: "What can Alex do? He can **write numbers**. How many numbers can he write? **Fifteen**.",
            optionsVi: ["Alex có thể viết được 15 con số", "Alex có thể viết được 5 con số", "Alex có thể viết được 10 con số"],
            answerVi: "Alex có thể viết được 15 con số"
          }
        ],
        questions: [
          { id: "ST1_L2_1", type: "input", audioSegment: { start: 49.0, end: 62.5 }, prompt: "1. How old is the robot (**Alex**)?", script: "He's **three** years old.", answer: "3", altAnswers: ["three"] },
          { id: "ST1_L2_2", type: "input", isNameSpelling: true, spellWord: "Lucy", audioSegment: { start: 69.5, end: 82.0 }, prompt: "2. What is **Tom's sister's** name?", script: "Her name is **Lucy** (**L-U-C-Y**).", answer: "Lucy", altAnswers: ["lucy"] },
          { id: "ST1_L2_3", type: "input", audioSegment: { start: 90.0, end: 103.5 }, prompt: "3. How many **friends** has Tom got at school?", script: "I have **eight** friends.", answer: "8", altAnswers: ["eight"] },
          { id: "ST1_L2_4", type: "input", isNameSpelling: true, spellWord: "Sue", audioSegment: { start: 112.5, end: 131.5 }, prompt: "4. What is **Alex's friend's** name?", script: "His friend's name is **Sue** (**S-U-E**).", answer: "Sue", altAnswers: ["sue"] },
          { id: "ST1_L2_5", type: "input", audioSegment: { start: 136.0, end: 154.0 }, prompt: "5. How many **numbers** can Alex write?", script: "He can write **fifteen** numbers.", answer: "15", altAnswers: ["fifteen"] }
        ]
      },

      // ==================== PART 3 ====================
      {
        part: 3,
        title: "Part 3: Listen and tick (✓) A, B or C",
        instruction: "Bước 1: Nghe hiểu 5 đoạn hội thoại ngắn từ MP3 gốc. Qua Bước 1 sẽ mở khóa Bước 2 để chọn đáp án A, B hoặc C!",
        audioUrl: "audio/succeed_t1_L_p3.mp3",
        fallbackSpeech: "1. Bill can see a shell. 2. May is singing in the living room. 3. Jill is playing with a giraffe. 4. Ben is having a mango and milk. 5. Pat wants to play basketball.",
        step1Clips: [
          {
            id: "ST1_L3_C1",
            start: 47.7, end: 60.0,
            scriptEn: "Can you see a boat? No. Can you see a spider? No, I can see a **shell**.",
            optionsVi: ["Bill nhìn thấy một vỏ sò (shell) ở bãi biển", "Bill nhìn thấy một con thuyền (boat) ở bãi biển", "Bill nhìn thấy một con nhện (spider) ở bãi biển"],
            answerVi: "Bill nhìn thấy một vỏ sò (shell) ở bãi biển"
          },
          {
            id: "ST1_L3_C2",
            start: 70.7, end: 79.0,
            scriptEn: "Is May in the kitchen? No, she's in the **living room**. Is she drawing? No, she's **singing**.",
            optionsVi: ["May đang vẽ tranh trong phòng khách", "May đang hát trong phòng khách", "May đang hát trong nhà bếp"],
            answerVi: "May đang hát trong phòng khách"
          },
          {
            id: "ST1_L3_C3",
            start: 90.6, end: 104.0,
            scriptEn: "Is it a frog or a crocodile? No, it's not green like them. Is it a **giraffe**? Yes, it is.",
            optionsVi: ["Jill đang chơi với một con ếch", "Jill đang chơi với một con cá sấu", "Jill đang chơi với một con hươu cao cổ"],
            answerVi: "Jill đang chơi với một con hươu cao cổ"
          },
          {
            id: "ST1_L3_C4",
            start: 113.0, end: 129.0,
            scriptEn: "Do you want a banana or a **mango**? A **mango**. We haven't got any juice. Do you want some **milk**? OK.",
            optionsVi: ["Ben ăn xoài và uống sữa", "Ben ăn xoài và uống nước cam ép", "Ben ăn chuối và uống nước ép"],
            answerVi: "Ben ăn xoài và uống sữa"
          },
          {
            id: "ST1_L3_C5",
            start: 138.4, end: 150.2,
            scriptEn: "Pat, do you want to play tennis? No. Do you want to play football? No, let's play **basketball**.",
            optionsVi: ["Pat muốn chơi quần vợt (tennis)", "Pat muốn chơi bóng rổ (basketball)", "Pat muốn chơi bóng đá (football)"],
            answerVi: "Pat muốn chơi bóng rổ (basketball)"
          }
        ],
        questions: [
          {
            id: "ST1_L3_1",
            audioSegment: { start: 41.9, end: 60.0 },
            prompt: "1. What can **Bill** see at the beach?",
            optionImages: [
              { letter: "A", src: "images/scenes/succeed_t1_L_p3_q1_A.png" },
              { letter: "B", src: "images/scenes/succeed_t1_L_p3_q1_B.png" },
              { letter: "C", src: "images/scenes/succeed_t1_L_p3_q1_C.png" }
            ],
            options: ["A", "B", "C"],
            answer: "C",
            script: "No, I can see a **shell**."
          },
          {
            id: "ST1_L3_2",
            audioSegment: { start: 66.1, end: 79.0 },
            prompt: "2. What is **May** doing?",
            optionImages: [
              { letter: "A", src: "images/scenes/succeed_t1_L_p3_q2_A.png" },
              { letter: "B", src: "images/scenes/succeed_t1_L_p3_q2_B.png" },
              { letter: "C", src: "images/scenes/succeed_t1_L_p3_q2_C.png" }
            ],
            options: ["A", "B", "C"],
            answer: "A",
            script: "She's in the **living room**. She's **singing**."
          },
          {
            id: "ST1_L3_3",
            audioSegment: { start: 85.3, end: 104.0 },
            prompt: "3. What is **Jill** playing with?",
            optionImages: [
              { letter: "A", src: "images/scenes/succeed_t1_L_p3_q3_A.png" },
              { letter: "B", src: "images/scenes/succeed_t1_L_p3_q3_B.png" },
              { letter: "C", src: "images/scenes/succeed_t1_L_p3_q3_C.png" }
            ],
            options: ["A", "B", "C"],
            answer: "C",
            script: "Oh, well, is it a **giraffe**? Yes, it is."
          },
          {
            id: "ST1_L3_4",
            audioSegment: { start: 110.0, end: 129.0 },
            prompt: "4. What is **Ben** having for breakfast?",
            optionImages: [
              { letter: "A", src: "images/scenes/succeed_t1_L_p3_q4_A.png" },
              { letter: "B", src: "images/scenes/succeed_t1_L_p3_q4_B.png" },
              { letter: "C", src: "images/scenes/succeed_t1_L_p3_q4_C.png" }
            ],
            options: ["A", "B", "C"],
            answer: "A",
            script: "A **mango**... Do you want some **milk**? OK."
          },
          {
            id: "ST1_L3_5",
            audioSegment: { start: 134.5, end: 150.2 },
            prompt: "5. What sport does **Pat** want to play?",
            optionImages: [
              { letter: "A", src: "images/scenes/succeed_t1_L_p3_q5_A.png" },
              { letter: "B", src: "images/scenes/succeed_t1_L_p3_q5_B.png" },
              { letter: "C", src: "images/scenes/succeed_t1_L_p3_q5_C.png" }
            ],
            options: ["A", "B", "C"],
            answer: "B",
            script: "No, let's play **basketball**."
          }
        ]
      },

      // ==================== PART 4 ====================
      {
        part: 4,
        title: "Part 4: Listen and colour the cats (Tô màu 5 chú mèo)",
        instruction: "Bước 1: Nghe hiểu vị trí & màu sắc từng chú mèo từ MP3 gốc. Qua Bước 1 sẽ mở khóa tranh nét đen nền trắng để bé tô màu!",
        audioUrl: "audio/succeed_t1_L_p4.mp3",
        sceneKey: "succeed_t1_L_p4",
        idPrefix: "ST1_L4",
        fallbackSpeech: "1. Colour the cat next to the computer grey. 2. Colour the cat in front of the radio green. 3. Colour the cat under the painting yellow. 4. Colour the cat between the piano and the bookcase purple. 5. Colour the cat sitting on the toy cow brown.",
        step1Clips: [
          {
            id: "ST1_L4_C1",
            start: 38.9, end: 56.0,
            scriptEn: "Do you see the cat **next to the computer**? Can I colour it **grey**? Yes, colour it **grey**.",
            optionsVi: ["Tô màu XÁM (grey) cho chú mèo bên cạnh máy tính", "Tô màu XANH LÁ (green) cho chú mèo bên cạnh máy tính", "Tô màu ĐỎ (red) cho chú mèo trên bàn"],
            answerVi: "Tô màu XÁM (grey) cho chú mèo bên cạnh máy tính"
          },
          {
            id: "ST1_L4_C2",
            start: 70.5, end: 85.0,
            scriptEn: "Can you see the cat **in front of the radio**? Well, colour it **green**.",
            optionsVi: ["Tô màu VÀNG (yellow) cho chú mèo phía trước đài radio", "Tô màu XANH LÁ (green) cho chú mèo phía trước đài radio", "Tô màu TÍM (purple) cho chú mèo sau đài radio"],
            answerVi: "Tô màu XANH LÁ (green) cho chú mèo phía trước đài radio"
          },
          {
            id: "ST1_L4_C3",
            start: 100.1, end: 114.5,
            scriptEn: "Do you see the cat **under the painting**? Would you like to colour that cat **yellow**? OK.",
            optionsVi: ["Tô màu NÂU (brown) cho chú mèo dưới bức tranh", "Tô màu XÁM (grey) cho chú mèo dưới bức tranh", "Tô màu VÀNG (yellow) cho chú mèo dưới bức tranh"],
            answerVi: "Tô màu VÀNG (yellow) cho chú mèo dưới bức tranh"
          },
          {
            id: "ST1_L4_C4",
            start: 129.0, end: 147.0,
            scriptEn: "There's a cat **between the piano and the bookcase**. Can I colour it **purple**? Yes, you can.",
            optionsVi: ["Tô màu TÍM (purple) cho chú mèo giữa đàn piano và tủ sách", "Tô màu ĐỎ (red) cho chú mèo trên đàn piano", "Tô màu XANH DƯƠNG (blue) cho chú mèo trong tủ sách"],
            answerVi: "Tô màu TÍM (purple) cho chú mèo giữa đàn piano và tủ sách"
          },
          {
            id: "ST1_L4_C5",
            start: 161.4, end: 181.0,
            scriptEn: "Do you see the **toy cow**? Yes, there's a cat **sitting on it**. Colour that cat **brown**.",
            optionsVi: ["Tô màu XANH LÁ (green) cho chú mèo ngồi trên con bò đồ chơi", "Tô màu NÂU (brown) cho chú mèo ngồi trên con bò đồ chơi", "Tô màu VÀNG (yellow) cho chú mèo cạnh con bò"],
            answerVi: "Tô màu NÂU (brown) cho chú mèo ngồi trên con bò đồ chơi"
          }
        ],
        questions: [
          { id: "ST1_L4_1", type: "svg_colour", audioSegment: { start: 38.9, end: 56.0 }, prompt: "Câu 1: Tô màu chú mèo **số 1** trên tranh", script: "Colour the cat **next to the computer** **grey**.", answer: "grey" },
          { id: "ST1_L4_2", type: "svg_colour", audioSegment: { start: 70.5, end: 85.0 }, prompt: "Câu 2: Tô màu chú mèo **số 2** trên tranh", script: "Colour the cat **in front of the radio** **green**.", answer: "green" },
          { id: "ST1_L4_3", type: "svg_colour", audioSegment: { start: 100.1, end: 114.5 }, prompt: "Câu 3: Tô màu chú mèo **số 3** trên tranh", script: "Colour the cat **under the painting** **yellow**.", answer: "yellow" },
          { id: "ST1_L4_4", type: "svg_colour", audioSegment: { start: 129.0, end: 147.0 }, prompt: "Câu 4: Tô màu chú mèo **số 4** trên tranh", script: "Colour the cat **between the piano and the bookcase** **purple**.", answer: "purple" },
          { id: "ST1_L4_5", type: "svg_colour", audioSegment: { start: 161.4, end: 181.0 }, prompt: "Câu 5: Tô màu chú mèo **số 5** trên tranh", script: "Colour the cat **sitting on the toy cow** **brown**.", answer: "brown" }
        ]
      }
    ]
  },

  // ==================== READING & WRITING (100% CHÍNH XÁC TỪ SÁCH SUCCEED TEST 1 — KHÔNG LỘ ĐÁP ÁN) ====================
  readingWriting: {
    parts: [
      {
        part: 1,
        title: "Part 1: Look and read. Put a tick (✓) or a cross (✗)",
        instruction: "Nhìn hình minh họa và chọn ✓ (Đúng) hoặc ✗ (Sai).",
        questions: [
          { id: "ST1_RW1_1", type: "tickcross", image: "images/scenes/succeed_t1_RW_p1_1.png", prompt: "1. This is a tree.", answer: "tick" },
          { id: "ST1_RW1_2", type: "tickcross", image: "images/scenes/succeed_t1_RW_p1_2.png", prompt: "2. This is a skirt.", answer: "cross" },
          { id: "ST1_RW1_3", type: "tickcross", image: "images/scenes/succeed_t1_RW_p1_3.png", prompt: "3. These are tigers.", answer: "cross" },
          { id: "ST1_RW1_4", type: "tickcross", image: "images/scenes/succeed_t1_RW_p1_4.png", prompt: "4. This is a baby.", answer: "tick" },
          { id: "ST1_RW1_5", type: "tickcross", image: "images/scenes/succeed_t1_RW_p1_5.png", prompt: "5. These are goats.", answer: "tick" }
        ]
      },
      {
        part: 2,
        title: "Part 2: Look and read. Write YES or NO (Classroom)",
        instruction: "Bước 1: Hiểu nghĩa 5 câu tiếng Anh trước (ẩn tranh). Đạt ≥80% sẽ mở khóa Bước 2 để nhìn tranh lớp học mới và chọn YES / NO!",
        sceneImage: "images/scenes/succeed_t1_RW_p2.png",
        step1Title: "🔒 Bước 1 / 2: Hiểu đúng nghĩa từng câu nhận định (đạt ≥80% để mở khóa tranh lớp học)",
        step2ButtonText: "🔓 Tiếp tục → Mở khóa Bước 2: Nhìn tranh chọn YES/NO",
        step1Prep: [
          { id: "RW2_P1", promptEn: "A girl has got a pencil and a ruler.", audioEn: "A girl has got a pencil and a ruler.", optionsVi: ["Một bạn gái có một cây bút chì và một cái thước kẻ.", "Một bạn trai có một quyển sách và cục tẩy.", "Cô giáo đang cầm một cái thước kẻ."], answerVi: "Một bạn gái có một cây bút chì và một cái thước kẻ." },
          { id: "RW2_P2", promptEn: "The teacher is eating a banana.", audioEn: "The teacher is eating a banana.", optionsVi: ["Cô giáo đang cầm một quả táo đỏ.", "Cô giáo đang ăn một quả chuối.", "Cô giáo đang viết lên bảng."], answerVi: "Cô giáo đang ăn một quả chuối." },
          { id: "RW2_P3", promptEn: "A boy is writing numbers on the board.", audioEn: "A boy is writing numbers on the board.", optionsVi: ["Một bạn trai đang đọc sách ở bàn.", "Một bạn gái đang vẽ tranh trên bảng.", "Một bạn trai đang viết các con số lên bảng."], answerVi: "Một bạn trai đang viết các con số lên bảng." },
          { id: "RW2_P4", promptEn: "A girl is holding a helicopter.", audioEn: "A girl is holding a helicopter.", optionsVi: ["Một bạn gái đang cầm một chiếc máy bay trực thăng.", "Một bạn gái đang cầm một quả bóng bay.", "Một bạn trai đang chơi ô tô đồ chơi."], answerVi: "Một bạn gái đang cầm một chiếc máy bay trực thăng." },
          { id: "RW2_P5", promptEn: "Three people are wearing glasses.", audioEn: "Three people are wearing glasses.", optionsVi: ["Có hai người đang đội mũ.", "Có ba người đang đeo kính mắt.", "Có năm bạn nhỏ đang ngồi học."], answerVi: "Có ba người đang đeo kính mắt." }
        ],
        questions: [
          { id: "ST1_RW2_1", type: "yesno", prompt: "1. A girl has got a pencil and a ruler.", answer: "no" },
          { id: "ST1_RW2_2", type: "yesno", prompt: "2. The teacher is eating a banana.", answer: "no" },
          { id: "ST1_RW2_3", type: "yesno", prompt: "3. A boy is writing numbers on the board.", answer: "yes" },
          { id: "ST1_RW2_4", type: "yesno", prompt: "4. A girl is holding a helicopter.", answer: "no" },
          { id: "ST1_RW2_5", type: "yesno", prompt: "5. Three people are wearing glasses.", answer: "yes" }
        ]
      },
      {
        part: 3,
        title: "Part 3: Spelling – Look at the pictures and write the words",
        instruction: "Nhìn tranh và các chữ cái xáo trộn, gõ đúng từ tiếng Anh.",
        questions: [
          { id: "ST1_RW3_1", type: "input", image: "images/scenes/succeed_t1_RW_p3_1.png", prompt: "1. (s, e, r, d, s)", answer: "dress" },
          { id: "ST1_RW3_2", type: "input", image: "images/scenes/succeed_t1_RW_p3_2.png", prompt: "2. (k, s, c, o)", answer: "sock" },
          { id: "ST1_RW3_3", type: "input", image: "images/scenes/succeed_t1_RW_p3_3.png", prompt: "3. (s, u, t, r, e, o, r, s)", answer: "trousers" },
          { id: "ST1_RW3_4", type: "input", image: "images/scenes/succeed_t1_RW_p3_4.png", prompt: "4. (k, r, i, s, t)", answer: "skirt" },
          { id: "ST1_RW3_5", type: "input", image: "images/scenes/succeed_t1_RW_p3_5.png", prompt: "5. (c, a, t, k, e, j)", answer: "jacket" }
        ]
      },
      {
        part: 4,
        title: "Part 4: Read this. Choose a word from the box (Parks)",
        instruction: "Bước 1: Hoàn thành Phần 1A (nghĩa từ trong kho) + Phần 1B (nghĩa từng câu đầy đủ). Đạt ≥80% sẽ mở khóa Bước 2 để nhìn Kho từ minh họa và tự gõ đúng chính tả từng từ!",
        sceneImage: "images/scenes/succeed_t1_RW_p4.png",
        step1Title: "🔒 Bước 1 / 2: Phần 1A (Kho từ) + Phần 1B (Hiểu nghĩa từng câu đầy đủ) — Đạt ≥80% để mở khóa Bước 2",
        step2ButtonText: "🔓 Tiếp tục → Mở khóa Bước 2: Nhìn Kho từ & Gõ từ điền chỗ trống",
        step1Prep: [
          // Phần 1A: Hiểu nhanh từ khó/mới trong kho từ
          { id: "RW4_A1", section: "1A", sectionTitle: "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ", promptEn: "trees", audioEn: "trees", optionsVi: ["những cái cây", "những ngôi nhà", "những đôi giày"], answerVi: "những cái cây" },
          { id: "RW4_A2", section: "1A", promptEn: "flowers", audioEn: "flowers", optionsVi: ["những chú chó", "những bông hoa", "những con diều"], answerVi: "những bông hoa" },
          { id: "RW4_A3", section: "1A", promptEn: "frogs", audioEn: "frogs", optionsVi: ["những con mèo", "những con vịt", "những con ếch"], answerVi: "những con ếch" },
          { id: "RW4_A4", section: "1A", promptEn: "kites", audioEn: "kites", optionsVi: ["những con diều", "những quả bóng", "những chiếc xe đạp"], answerVi: "những con diều" },
          { id: "RW4_A5", section: "1A", promptEn: "tennis", audioEn: "tennis", optionsVi: ["bóng đá (football)", "quần vợt (tennis)", "bơi lội (swimming)"], answerVi: "quần vợt (tennis)" },
          // Phần 1B: Hiểu nghĩa từng câu đầy đủ chứa chỗ trống (KHÔNG lộ đáp án tiếng Anh!)
          { id: "RW4_B1", section: "1B", sectionTitle: "Phần 1B – Hiểu nghĩa từng câu đầy đủ (vẫn để trống phần cần điền)", promptEn: "Parks are **nice places for children to play**.", audioEn: "Parks are nice places for children to play.", optionsVi: ["Công viên là những nơi tuyệt vời cho trẻ em vui chơi.", "Công viên chỉ dành cho người lớn đi bộ.", "Trường học là nơi có rất nhiều bàn ghế."], answerVi: "Công viên là những nơi tuyệt vời cho trẻ em vui chơi." },
          { id: "RW4_B2", section: "1B", promptEn: "In a park, there are **big green ___** and **pretty ___**.", audioEn: "In a park, there are big green and pretty things.", optionsVi: ["Trong nhà có một cái bàn nhỏ và hai cái ghế.", "Trong công viên có những ... lớn màu xanh lá và những ... xinh đẹp.", "Trên bầu trời có rất nhiều đám mây trắng."], answerVi: "Trong công viên có những ... lớn màu xanh lá và những ... xinh đẹp." },
          { id: "RW4_B3", section: "1B", promptEn: "Sometimes there is **water with green ___ in it**.", audioEn: "Sometimes there is water with green animals in it.", optionsVi: ["Đôi khi có mặt nước với những ... màu xanh lá ở trong đó.", "Đôi khi trời mưa to nên không ai đi chơi.", "Trong công viên có một hồ bơi màu đỏ."], answerVi: "Đôi khi có mặt nước với những ... màu xanh lá ở trong đó." },
          { id: "RW4_B4", section: "1B", promptEn: "**On windy days**, kids **fly ___** and play sports like ___.", audioEn: "On windy days, kids fly them and play sports.", optionsVi: ["Vào những ngày nắng nóng, các bạn nhỏ đi bơi ở biển.", "Vào những ngày có gió, các bạn nhỏ thả ... và chơi các môn thể thao như ...", "Vào buổi tối, các bạn nhỏ đi ngủ sớm."], answerVi: "Vào những ngày có gió, các bạn nhỏ thả ... và chơi các môn thể thao như ..." },
          { id: "RW4_B5", section: "1B", promptEn: "In the park, kids **play sports like ___**.", audioEn: "In the park, kids play sports.", optionsVi: ["Ở công viên, các bạn nhỏ ăn sáng trước khi đi học.", "Ở công viên, các bạn nhỏ vẽ tranh trong phòng khách.", "Ở công viên, các bạn nhỏ chơi các môn thể thao như ..."], answerVi: "Ở công viên, các bạn nhỏ chơi các môn thể thao như ..." }
        ],
        wordBank: [
          { word: "children", image: "images/vocab/wb_children.png", isExample: true },
          { word: "trees", image: "images/vocab/wb_trees.png" },
          { word: "flowers", image: "images/vocab/wb_flowers.png" },
          { word: "frogs", image: "images/vocab/wb_frogs.png" },
          { word: "kites", image: "images/vocab/wb_kites.png" },
          { word: "tennis", image: "images/vocab/wb_tennis.png" },
          { word: "dogs", image: "images/vocab/wb_dogs.png" },
          { word: "shoes", image: "images/vocab/wb_shoes.png" }
        ],
        passage: "Parks are nice places for <b>children</b> to play. In a park, there are big green <b>(1) _____</b> and pretty <b>(2) _____</b>. Sometimes there is water with green <b>(3) _____</b> in it. On windy days, kids fly <b>(4) _____</b> and play sports like <b>(5) _____</b>.",
        questions: [
          { id: "ST1_RW4_1", type: "input", isWordBankInput: true, prompt: "In a park, there are big green **(1) _____** and pretty (2) _____.", placeholder: "Nhìn Kho từ và gõ từ (1)...", answer: "trees" },
          { id: "ST1_RW4_2", type: "input", isWordBankInput: true, prompt: "In a park, there are big green (1) _____ and pretty **(2) _____**.", placeholder: "Nhìn Kho từ và gõ từ (2)...", answer: "flowers" },
          { id: "ST1_RW4_3", type: "input", isWordBankInput: true, prompt: "Sometimes there is water with green **(3) _____** in it.", placeholder: "Nhìn Kho từ và gõ từ (3)...", answer: "frogs" },
          { id: "ST1_RW4_4", type: "input", isWordBankInput: true, prompt: "On windy days, kids fly **(4) _____** and play sports like (5) _____.", placeholder: "Nhìn Kho từ và gõ từ (4)...", answer: "kites" },
          { id: "ST1_RW4_5", type: "input", isWordBankInput: true, prompt: "On windy days, kids fly (4) _____ and play sports like **(5) _____**.", placeholder: "Nhìn Kho từ và gõ từ (5)...", answer: "tennis" }
        ]
      },
      {
        part: 5,
        title: "Part 5: Story Pictures – Write ONE-word answers",
        instruction: "Bước 1: Hiểu nghĩa 5 câu hỏi tiếng Anh trước. Đạt ≥80% sẽ mở khóa Bước 2 (3 tranh câu chuyện) để trả lời 1 từ!",
        storyImages: [
          { src: "images/scenes/succeed_t1_RW_p5_1.png", label: "Picture 1 (Tranh 1)" },
          { src: "images/scenes/succeed_t1_RW_p5_2.png", label: "Picture 2 (Tranh 2)" },
          { src: "images/scenes/succeed_t1_RW_p5_3.png", label: "Picture 3 (Tranh 3)" }
        ],
        step1Title: "🔒 Bước 1 / 2: Hiểu đúng nghĩa của từng câu hỏi (đạt ≥80% để mở khóa 3 tranh câu chuyện)",
        step1Prep: [
          { id: "RW5_P1", promptEn: "What is the boy doing?", optionsVi: ["Cậu bé đang làm gì?", "Cậu bé đang ở đâu?", "Cậu bé mấy tuổi?"], answerVi: "Cậu bé đang làm gì?" },
          { id: "RW5_P2", promptEn: "What is the woman standing on?", optionsVi: ["Người phụ nữ đang cầm gì?", "Người phụ nữ đang đứng trên cái gì?", "Người phụ nữ mặc áo màu gì?"], answerVi: "Người phụ nữ đang đứng trên cái gì?" },
          { id: "RW5_P3", promptEn: "How many pictures are there on the wall?", optionsVi: ["Bức tranh trên tường màu gì?", "Ai đang vẽ tranh?", "Có bao nhiêu bức tranh trên tường?"], answerVi: "Có bao nhiêu bức tranh trên tường?" },
          { id: "RW5_P4", promptEn: "Who's pointing?", optionsVi: ["Ai đang chỉ tay?", "Ai đang ngồi?", "Ai đang ngủ?"], answerVi: "Ai đang chỉ tay?" },
          { id: "RW5_P5", promptEn: "What's the mouse doing?", optionsVi: ["Con chuột màu gì?", "Con chuột đang làm gì?", "Có mấy con chuột?"], answerVi: "Con chuột đang làm gì?" }
        ],
        questions: [
          { id: "ST1_RW5_1", type: "input", prompt: "1. What is the boy doing? (Picture 1) → _____", answer: "reading" },
          { id: "ST1_RW5_2", type: "input", prompt: "2. What is the woman standing on? (Picture 2) → a _____", answer: "chair" },
          { id: "ST1_RW5_3", type: "input", prompt: "3. How many pictures are there on the wall? (Picture 2) → _____", answer: "4", altAnswers: ["four"] },
          { id: "ST1_RW5_4", type: "input", prompt: "4. Who's pointing? (Picture 3) → the _____", answer: "girl" },
          { id: "ST1_RW5_5", type: "input", prompt: "5. What's the mouse doing? (Picture 3) → _____", answer: "running" }
        ]
      }
    ]
  },

  // ==================== SPEAKING (100% CHÍNH XÁC TỪ KEY TRANG 19 — TƯƠNG TÁC CHẠM & KÉO THẢ) ====================
  speaking: {
    interactive: {
      sceneImage: "images/scenes/succeed_t1_S_kitchen.png",
      hotspots: {"woman": {"x": 35, "y": 42, "r": 14, "rh": 36, "label": "woman"}, "cake": {"x": 36, "y": 40, "r": 8, "rh": 8, "label": "cake"}, "clock": {"x": 69, "y": 25, "r": 8, "rh": 10, "label": "clock"}, "table": {"x": 59, "y": 60, "r": 14, "rh": 16, "label": "table"}, "chair": {"x": 63, "y": 73, "r": 10, "rh": 18, "label": "chair"}, "bread": {"x": 59, "y": 53, "r": 10, "rh": 8, "label": "bread"}, "monkeys": {"x": 75, "y": 76, "r": 12, "rh": 16, "label": "monkey"}, "girl": {"x": 40, "y": 74, "r": 11, "rh": 18, "label": "girl"}, "boy": {"x": 58, "y": 76, "r": 11, "rh": 18, "label": "boy"}},
      pointHotspotKeys: ["woman", "cake", "clock", "bread", "chair", "monkeys", "girl", "boy"],
      dropZones: {"under_chair": {"x": 63, "y": 79, "r": 12, "label": "dưới cái ghế"}, "in_front_of_bread": {"x": 58, "y": 56, "r": 12, "label": "trước ổ bánh mì"}, "between_children": {"x": 49, "y": 77, "r": 12, "label": "giữa hai bạn nhỏ"}},
      part1Cards: [
        { id: "horse",      label: "horse",      image: "images/scenes/obj_horse.png" },
        { id: "coconut",    label: "coconut",    image: "images/scenes/obj_coconut.png" },
        { id: "baseball",   label: "baseball",   image: "images/scenes/obj_baseball.png" },
        { id: "apple",      label: "apple",      image: "images/scenes/obj_apple.png" },
        { id: "cow",        label: "cow",        image: "images/scenes/obj_cow.png" },
        { id: "egg",        label: "egg",        image: "images/scenes/obj_egg.png" },
        { id: "basketball", label: "basketball", image: "images/scenes/obj_basketball.png" },
        { id: "burger",     label: "burger",     image: "images/scenes/obj_burger.png" }
      ],
      steps: [
        {
          id: "SP_INTRO",
          partLabel: "Mở đầu (Intro)",
          mode: "speak",
          examinerEn: "Hello. My name's Ms Smith. What's your name?",
          questionVi: "Xin chào. Tên cô là Ms Smith. Tên của con là gì?",
          backupEn: "Are you Minh? What's your name?",
          evalType: "open",
          topic: "name",
          hintVi: "Chào giám khảo và nói tên của con (VD: Hello! My name's ...).",
          sampleAnswer: "Hello! My name's Minh Anh."
        },
        {
          id: "SP_P1_INTRO",
          partLabel: "Part 1: Kitchen Scene (Giới thiệu)",
          mode: "scene_intro",
          highlightKey: "woman",
          examinerEn: "Look at this. This is a kitchen. A family is in the kitchen. Here's a woman.",
          hintVi: "Quan sát bức tranh nhà bếp và người phụ nữ được khoanh sáng, sau đó bấm Tiếp tục."
        },
        {
          id: "SP_P1_CAKE",
          partLabel: "Part 1: Chạm đồ vật trên tranh (1/2)",
          mode: "point_scene",
          targetKey: "cake",
          examinerEn: "Where's the cake?",
          backupEn: "Is this the cake?",
          hintVi: "Con chạm trực tiếp vào chiếc bánh (cake) đang đặt trên bàn nhé!"
        },
        {
          id: "SP_P1_CLOCK",
          partLabel: "Part 1: Chạm đồ vật trên tranh (2/2)",
          mode: "point_scene",
          targetKey: "clock",
          examinerEn: "Where's the clock?",
          backupEn: "Is this the clock?",
          hintVi: "Con chạm trực tiếp vào chiếc đồng hồ (clock) treo trên tường nhé!"
        },
        {
          id: "SP_P1_HORSE",
          partLabel: "Part 1: Thẻ đồ vật 1/3 – Horse",
          mode: "pick_and_place",
          cardId: "horse",
          dropZoneKey: "under_chair",
          pickExaminerEn: "Now look at these. Which is the horse?",
          pickHintVi: "Chạm chọn đúng thẻ con ngựa (horse) ở khay bên dưới.",
          placeExaminerEn: "I'm putting the horse on the table. Now you put the horse under the chair.",
          placeBackupEn: "Where's the chair? Put the horse under the chair.",
          placeHintVi: "Kéo thả thẻ con ngựa (hoặc chạm thẻ rồi chạm lên tranh) đặt ở dưới cái ghế (under the chair)."
        },
        {
          id: "SP_P1_COCONUT",
          partLabel: "Part 1: Thẻ đồ vật 2/3 – Coconut",
          mode: "pick_and_place",
          cardId: "coconut",
          dropZoneKey: "in_front_of_bread",
          pickExaminerEn: "Which is the coconut?",
          pickHintVi: "Chạm chọn đúng thẻ quả dừa (coconut) ở khay bên dưới.",
          placeExaminerEn: "Put the coconut in front of the bread.",
          placeBackupEn: "Where's the bread? Put the coconut in front of the bread.",
          placeHintVi: "Kéo thả thẻ quả dừa đặt ở phía trước ổ bánh mì (in front of the bread)."
        },
        {
          id: "SP_P1_BASEBALL",
          partLabel: "Part 1: Thẻ đồ vật 3/3 – Baseball",
          mode: "pick_and_place",
          cardId: "baseball",
          dropZoneKey: "between_children",
          pickExaminerEn: "Which is the baseball?",
          pickHintVi: "Chạm chọn đúng thẻ quả bóng chày (baseball) ở khay bên dưới.",
          placeExaminerEn: "Put the baseball between the two children.",
          placeBackupEn: "Where are the two children? Put the baseball between the two children.",
          placeHintVi: "Kéo thả thẻ quả bóng chày đặt ở giữa hai bạn nhỏ (between the two children)."
        },
        {
          id: "SP_P2_MONKEYS_1",
          partLabel: "Part 2: Chi tiết tranh (Monkeys – Câu 1/3)",
          mode: "scene_speak",
          highlightKey: "monkeys",
          examinerEn: "Now, what's this?",
          questionVi: "Bây giờ, đây là con gì?",
          backupEn: "Is it a monkey?",
          evalType: "fixed",
          keywords: ["monkey", "monkeys"],
          hintVi: "Đây là con khỉ (monkey).",
          sampleAnswer: "It's a monkey."
        },
        {
          id: "SP_P2_MONKEYS_2",
          partLabel: "Part 2: Chi tiết tranh (Monkeys – Câu 2/3)",
          mode: "scene_speak",
          highlightKey: "monkeys",
          examinerEn: "What colour is it?",
          questionVi: "Nó có màu gì?",
          backupEn: "Is it brown?",
          evalType: "fixed",
          keywords: ["brown"],
          hintVi: "Màu nâu (brown).",
          sampleAnswer: "It's brown."
        },
        {
          id: "SP_P2_MONKEYS_3",
          partLabel: "Part 2: Chi tiết tranh (Monkeys – Câu 3/3)",
          mode: "scene_speak",
          highlightKey: "monkeys",
          examinerEn: "How many monkeys are there?",
          questionVi: "Có bao nhiêu con khỉ ở trong tranh?",
          backupEn: "Are there two? Three?",
          evalType: "fixed",
          keywords: ["two", "2", "to", "too"],
          hintVi: "Đếm số con khỉ trong tranh: 2 con (two).",
          sampleAnswer: "Two. / There are two monkeys."
        },
        {
          id: "SP_P2_GIRL",
          partLabel: "Part 2: Chi tiết tranh (Girl)",
          mode: "scene_speak",
          highlightKey: "girl",
          examinerEn: "What's the girl doing?",
          questionVi: "Bạn gái đang làm gì?",
          backupEn: "Is she drawing?",
          evalType: "fixed",
          keywords: ["draw", "drawing", "paint", "painting"],
          hintVi: "Bé gái đang vẽ tranh (drawing).",
          sampleAnswer: "She's drawing. / The girl is drawing."
        },
        {
          id: "SP_P2_BOY",
          partLabel: "Part 2: Chi tiết tranh (Boy)",
          mode: "scene_speak",
          highlightKey: "boy",
          examinerEn: "Tell me about this boy.",
          questionVi: "Hãy kể cho cô nghe về bạn trai này (bạn đang làm gì / mặc gì?).",
          backupEn: "Where is he sitting? What colour are his shoes?",
          evalType: "describe",
          keywords: [
            "painting", "paint", "drawing", "draw", "sitting", "sit", "floor",
            "green shoes", "shoes", "shoe", "green", "blue", "purple", "t-shirt", "tshirt", "shirt", "shorts", "brown hair", "hair",
            "happy", "smiling", "smile", "boy", "he is", "he's", "hes", "wearing"
          ],
          hintVi: "Con có thể nói bất kỳ đặc điểm nào đúng trên tranh: đang vẽ/tô màu (painting/drawing), ngồi trên sàn (sitting on the floor), đi giày xanh lá (green shoes), mặc áo xanh/tím...",
          sampleAnswer: "He's sitting on the floor. He's wearing green shoes."
        },
        {
          id: "SP_P3_APPLE_1",
          partLabel: "Part 3.1: Object Card – Apple (Câu 1/3)",
          mode: "card_speak",
          cardImage: "images/scenes/obj_apple.png",
          examinerEn: "What's this?",
          questionVi: "Đây là cái gì?",
          backupEn: "Is it an apple?",
          evalType: "fixed",
          keywords: ["apple", "apples"],
          hintVi: "Đây là quả táo (an apple).",
          sampleAnswer: "It's an apple."
        },
        {
          id: "SP_P3_APPLE_2",
          partLabel: "Part 3.1: Object Card – Apple (Câu 2/3)",
          mode: "card_speak",
          cardImage: "images/scenes/obj_apple.png",
          examinerEn: "Do you like eating apples?",
          questionVi: "Con có thích ăn táo không?",
          backupEn: "Yes or no?",
          evalType: "open",
          topic: "yesno",
          hintVi: "Con có thích ăn táo không? (Yes, I do. / No, I don't.)",
          sampleAnswer: "Yes, I do."
        },
        {
          id: "SP_P3_APPLE_3",
          partLabel: "Part 3.1: Object Card – Apple (Câu 3/3)",
          mode: "card_speak",
          cardImage: "images/scenes/obj_apple.png",
          examinerEn: "What's your favourite fruit?",
          questionVi: "Loại trái cây yêu thích nhất của con là gì?",
          backupEn: "Do you like bananas or mangoes?",
          evalType: "open",
          topic: "fruit",
          hintVi: "Kể tên 1 loại trái cây con thích nhất.",
          sampleAnswer: "My favourite fruit is mango."
        },
        {
          id: "SP_P3_COW_1",
          partLabel: "Part 3.2: Object Card – Cow (Câu 1/3)",
          mode: "card_speak",
          cardImage: "images/scenes/obj_cow.png",
          examinerEn: "What's this?",
          questionVi: "Đây là con gì?",
          backupEn: "Is it a cow?",
          evalType: "fixed",
          keywords: ["cow", "cows"],
          hintVi: "Đây là con bò (a cow).",
          sampleAnswer: "It's a cow."
        },
        {
          id: "SP_P3_COW_2",
          partLabel: "Part 3.2: Object Card – Cow (Câu 2/3)",
          mode: "card_speak",
          cardImage: "images/scenes/obj_cow.png",
          examinerEn: "Do you have a pet?",
          questionVi: "Con có nuôi thú cưng không?",
          backupEn: "Have you got a dog or a cat?",
          evalType: "open",
          topic: "yesno",
          hintVi: "Con có nuôi thú cưng không? (Yes, I do. / No, I don't.)",
          sampleAnswer: "No, I don't."
        },
        {
          id: "SP_P3_COW_3",
          partLabel: "Part 3.2: Object Card – Cow (Câu 3/3)",
          mode: "card_speak",
          cardImage: "images/scenes/obj_cow.png",
          examinerEn: "Which animal do you want to have?",
          questionVi: "Con muốn nuôi con vật nào?",
          backupEn: "Do you want a dog or a cat?",
          evalType: "open",
          topic: "animal",
          hintVi: "Con muốn nuôi con vật nào?",
          sampleAnswer: "I want to have a dog."
        },
        {
          id: "SP_P3_EGG_1",
          partLabel: "Part 3.3: Object Card – Egg (Câu 1/3)",
          mode: "card_speak",
          cardImage: "images/scenes/obj_egg.png",
          examinerEn: "What's this?",
          questionVi: "Đây là cái gì?",
          backupEn: "Is it an egg?",
          evalType: "fixed",
          keywords: ["egg", "eggs"],
          hintVi: "Đây là quả trứng (an egg).",
          sampleAnswer: "It's an egg."
        },
        {
          id: "SP_P3_EGG_2",
          partLabel: "Part 3.3: Object Card – Egg (Câu 2/3)",
          mode: "card_speak",
          cardImage: "images/scenes/obj_egg.png",
          examinerEn: "Do you like eating eggs?",
          questionVi: "Con có thích ăn trứng không?",
          backupEn: "Yes or no?",
          evalType: "open",
          topic: "yesno",
          hintVi: "Con có thích ăn trứng không? (Yes, I do. / No, I don't.)",
          sampleAnswer: "Yes, I do."
        },
        {
          id: "SP_P3_EGG_3",
          partLabel: "Part 3.3: Object Card – Egg (Câu 3/3)",
          mode: "card_speak",
          cardImage: "images/scenes/obj_egg.png",
          examinerEn: "What do you eat for breakfast?",
          questionVi: "Con hay ăn gì vào bữa sáng?",
          backupEn: "Do you eat bread or noodles for breakfast?",
          evalType: "open",
          topic: "food",
          hintVi: "Bữa sáng con hay ăn món gì?",
          sampleAnswer: "I eat bread and eggs."
        },
        {
          id: "SP_P3_BASKETBALL_1",
          partLabel: "Part 3.4: Object Card – Basketball (Câu 1/3)",
          mode: "card_speak",
          cardImage: "images/scenes/obj_basketball.png",
          examinerEn: "What's this?",
          questionVi: "Đây là quả gì?",
          backupEn: "Is it a basketball?",
          evalType: "fixed",
          keywords: ["basketball", "ball"],
          hintVi: "Đây là quả bóng rổ (a basketball).",
          sampleAnswer: "It's a basketball."
        },
        {
          id: "SP_P3_BASKETBALL_2",
          partLabel: "Part 3.4: Object Card – Basketball (Câu 2/3)",
          mode: "card_speak",
          cardImage: "images/scenes/obj_basketball.png",
          examinerEn: "Do you play basketball?",
          questionVi: "Con có chơi bóng rổ không?",
          backupEn: "Yes or no?",
          evalType: "open",
          topic: "yesno",
          hintVi: "Con có chơi bóng rổ không? (Yes, I do. / No, I don't.)",
          sampleAnswer: "No, I don't."
        },
        {
          id: "SP_P3_BASKETBALL_3",
          partLabel: "Part 3.4: Object Card – Basketball (Câu 3/3)",
          mode: "card_speak",
          cardImage: "images/scenes/obj_basketball.png",
          examinerEn: "Which sport do you like playing?",
          questionVi: "Con thích chơi môn thể thao nào?",
          backupEn: "Do you like football or badminton?",
          evalType: "open",
          topic: "sport",
          hintVi: "Con thích chơi môn thể thao nào?",
          sampleAnswer: "I like playing football."
        },
        {
          id: "SP_P4_1",
          partLabel: "Part 4: Câu hỏi cá nhân (Câu 1/3)",
          mode: "speak",
          examinerEn: "Now, do you have a garden at your house?",
          questionVi: "Nhà con có vườn không?",
          backupEn: "Is there a garden at your house?",
          evalType: "open",
          topic: "yesno",
          hintVi: "Nhà con có vườn không? (Yes, I do. / No, I don't.)",
          sampleAnswer: "No, I don't."
        },
        {
          id: "SP_P4_2",
          partLabel: "Part 4: Câu hỏi cá nhân (Câu 2/3)",
          mode: "speak",
          examinerEn: "Where do you live?",
          questionVi: "Con sống ở đâu?",
          backupEn: "Do you live in a house or a flat?",
          evalType: "open",
          topic: "place",
          hintVi: "Con sống ở đâu? (I live in a house / flat in ...)",
          sampleAnswer: "I live in a house."
        },
        {
          id: "SP_P4_3",
          partLabel: "Part 4: Câu hỏi cá nhân (Câu 3/3)",
          mode: "speak",
          examinerEn: "Who do you play with?",
          questionVi: "Con hay chơi cùng với ai?",
          backupEn: "Do you play with your friends or your brother?",
          evalType: "open",
          topic: "people",
          hintVi: "Con hay chơi cùng ai? (my friends / my brother / my sister)",
          sampleAnswer: "I play with my friends."
        },
        {
          id: "SP_CLOSING",
          partLabel: "Kết thúc Speaking",
          mode: "closing",
          examinerEn: "OK. Thank you. Goodbye.",
          hintVi: "Chào tạm biệt giám khảo (Thank you! Goodbye!) rồi bấm Hoàn thành Speaking để nhận chứng chỉ 15 Khiên!",
          sampleAnswer: "Thank you. Goodbye!"
        }
      ]
    },
    parts: [
      {
        part: 1,
        title: "Part 1: Kitchen Scene & Object Cards (Succeed Test 1)",
        prompts: [
          {
            id: "ST1_S1_1",
            questionHtml: "Look at this. This is a kitchen. **Where's the cake?** **Where's the clock?**",
            speechText: "Look at this. This is a kitchen. Where is the cake? Where is the clock?",
            hintVi: "Chỉ vào cái bánh (cake) trên bàn và đồng hồ (clock) trên tường.",
            sampleAnswer: "Here is the cake on the table. Here is the clock on the wall."
          },
          {
            id: "ST1_S1_2",
            questionHtml: "Put the **horse** **under the chair**. Put the **coconut** **in front of the bread**. Put the **baseball** **between the two children**.",
            speechText: "Put the horse under the chair. Put the coconut in front of the bread. Put the baseball between the two children.",
            hintVi: "Luyện 3 giới từ vị trí: under the chair, in front of the bread, between the two children.",
            sampleAnswer: "The horse is under the chair. The coconut is in front of the bread."
          }
        ]
      },
      {
        part: 2,
        title: "Part 2: Scene Details (Monkeys, Girl, Boy)",
        prompts: [
          {
            id: "ST1_S2_1",
            questionHtml: "**What's this?** (monkey) **What colour is it?** **How many monkeys are there?**",
            speechText: "What is this? What colour is it? How many monkeys are there?",
            hintVi: "Con khỉ (monkey), màu nâu (brown), có 2 con (two).",
            sampleAnswer: "It's a monkey. It's brown. There are two monkeys."
          },
          {
            id: "ST1_S2_2",
            questionHtml: "**What's the girl doing?** **Tell me about this boy.**",
            speechText: "What is the girl doing? Tell me about this boy.",
            hintVi: "Cô bé đang vẽ (drawing). Cậu bé đang ngồi trên sàn và đi giày xanh lá.",
            sampleAnswer: "The girl is drawing. The boy is sitting on the floor. He's wearing green shoes."
          }
        ]
      },
      {
        part: 3,
        title: "Part 3: Object Cards (Apple, Cow, Egg, Basketball)",
        prompts: [
          {
            id: "ST1_S3_1",
            questionHtml: "**Do you like eating apples?** **What's your favourite fruit?**",
            speechText: "Do you like eating apples? What is your favourite fruit?",
            hintVi: "Trả lời ngắn: Yes, I do / No, I don't. My favourite fruit is...",
            sampleAnswer: "Yes, I do. My favourite fruit is pears / mangoes."
          },
          {
            id: "ST1_S3_2",
            questionHtml: "**Do you play basketball?** **Which sport do you like playing?**",
            speechText: "Do you play basketball? Which sport do you like playing?",
            hintVi: "Con có chơi bóng rổ không? Con thích chơi môn nào?",
            sampleAnswer: "Yes, I do. I like playing table tennis / football."
          }
        ]
      },
      {
        part: 4,
        title: "Part 4: Personal Questions (Garden, Home, Friends)",
        prompts: [
          {
            id: "ST1_S4_1",
            questionHtml: "**Do you have a garden at your house?** **Where do you live?** **Who do you play with?**",
            speechText: "Do you have a garden at your house? Where do you live? Who do you play with?",
            hintVi: "Nhà con có vườn không? Con sống ở đâu? Con chơi với ai?",
            sampleAnswer: "Yes, I do. I live in Hanoi. I play with my friends and my brother."
          }
        ]
      }
    ]
  }
};
