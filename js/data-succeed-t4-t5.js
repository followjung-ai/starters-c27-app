/**
 * SUCCEED IN STARTERS – TEST 4 & TEST 5 (GOLD STANDARD 100% CHÍNH XÁC TỪ SÁCH & MP3 GỐC)
 */
window.SUCCEED_TEST_4 = {
  id: "SUCCEED_T4",
  series: "Succeed in Starters (8 Practice Tests)",
  seriesKey: "succeed",
  name: "Succeed in Starters – Test 4 (Full MP3 + 2D chuẩn gốc)",
  subtitle: "Math Class • Cats • Park & Motorbike Speaking (100% đúng sách & MP3 gốc)",
  badge: "⭐ Chuẩn MP3 gốc",

  listening: {
    parts: [
      {
        part: 1,
        title: "Part 1: Listen and draw lines (Math Class)",
        instruction: "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để nối tên 5 bạn học trong lớp!",
        audioUrl: "audio/succeed_t4_L_p1.mp3",
        sceneKey: "succeed_t4_L_p1",
        idPrefix: "ST4_L1",
        fallbackSpeech: "1. Anna is wearing a blue dress sitting between two boys. 2. Alex is in front of the girl in the blue dress. 3. Hugo is wearing a purple T-shirt. 4. Mark is standing in front of the door with a red bag. 5. Ben has black hair and a rubber on his desk.",
        step1Clips: [
          { id: "ST4_L1_C1", start: 78.0, end: 99.0, scriptEn: "Who's that girl? She's **sitting between two boys**, and she's wearing a **blue dress**. Her name's **Anna**.", optionsVi: ["Anna là bạn gái mặc váy xanh dương ngồi giữa hai bạn trai", "Anna là bạn gái cầm quyển sách đỏ", "Anna là cô giáo đang đứng trước bảng"], answerVi: "Anna là bạn gái mặc váy xanh dương ngồi giữa hai bạn trai" },
          { id: "ST4_L1_C2", start: 99.0, end: 123.0, scriptEn: "And this is **Alex**. He's **in front of the girl in the blue dress**.", optionsVi: ["Alex là cậu bé mặc áo tím ngồi phía sau", "Alex là cậu bé ngồi ngay trước bạn gái mặc váy xanh dương", "Alex là cậu bé đứng trước cửa"], answerVi: "Alex là cậu bé ngồi ngay trước bạn gái mặc váy xanh dương" },
          { id: "ST4_L1_C3", start: 123.0, end: 142.0, scriptEn: "Who's that boy? He's sitting. Is he wearing a **purple** or a green T-shirt? A **purple** one. His name's **Hugo**.", optionsVi: ["Hugo là cậu bé mặc áo xanh lá", "Hugo là cậu bé mặc áo thun màu tím ngồi phía sau", "Hugo là cậu bé cầm quả địa cầu"], answerVi: "Hugo là cậu bé mặc áo thun màu tím ngồi phía sau" },
          { id: "ST4_L1_C4", start: 142.0, end: 155.0, scriptEn: "Who's the boy with the **red bag**? Is he **standing in front of the door**? Yes, he is. That's my friend **Mark**.", optionsVi: ["Mark là cậu bé đeo cặp đỏ đứng trước cửa lớp", "Mark là cậu bé có cục tẩy trên bàn", "Mark là cậu bé mặc áo tím"], answerVi: "Mark là cậu bé đeo cặp đỏ đứng trước cửa lớp" },
          { id: "ST4_L1_C5", start: 155.0, end: 178.0, scriptEn: "And who's that boy with **black hair**? There's a **rubber on his desk**. His name's **Ben**.", optionsVi: ["Ben là cậu bé đứng trước cửa lớp", "Ben là cậu bé mặc áo đỏ gần quả địa cầu", "Ben là cậu bé tóc đen có cục tẩy trên bàn"], answerVi: "Ben là cậu bé tóc đen có cục tẩy trên bàn" }
        ],
        questions: [
          { id: "ST4_L1_1", type: "svg_match", audioSegment: { start: 78.0, end: 99.0 }, prompt: "Câu 1: Nối tên cho điểm số 1 trên tranh", script: "Her name's **Anna**, wearing a **blue dress**.", answer: "Anna" },
          { id: "ST4_L1_2", type: "svg_match", audioSegment: { start: 99.0, end: 123.0 }, prompt: "Câu 2: Nối tên cho điểm số 2 trên tranh", script: "This is **Alex**, in front of the girl in the blue dress.", answer: "Alex" },
          { id: "ST4_L1_3", type: "svg_match", audioSegment: { start: 123.0, end: 142.0 }, prompt: "Câu 3: Nối tên cho điểm số 3 trên tranh", script: "His name's **Hugo**, wearing a **purple T-shirt**.", answer: "Hugo" },
          { id: "ST4_L1_4", type: "svg_match", audioSegment: { start: 142.0, end: 155.0 }, prompt: "Câu 4: Nối tên cho điểm số 4 trên tranh", script: "That's **Mark**, standing in front of the **door**.", answer: "Mark" },
          { id: "ST4_L1_5", type: "svg_match", audioSegment: { start: 155.0, end: 178.0 }, prompt: "Câu 5: Nối tên cho điểm số 5 trên tranh", script: "His name's **Ben**, with a **rubber** on his desk.", answer: "Ben" }
        ]
      },
      {
        part: 2,
        title: "Part 2: Listen and write a name or a number (Tom's Photos)",
        instruction: "Bước 1: Nghe hiểu từng câu thoại về Tom, bạn Kim và em gái Pat. Qua Bước 1 sẽ mở khóa ô điền Tên / Số!",
        audioUrl: "audio/succeed_t4_L_p2.mp3",
        fallbackSpeech: "1. Kim, K-I-M. 2. Seven years old. 3. Bean Street, B-E-A-N. 4. House number 20. 5. Pat, P-A-T.",
        step1Clips: [
          { id: "ST4_L2_C1", start: 43.0, end: 55.0, isNameSpelling: true, spellWord: "Kim", scriptEn: "Who's in this photo? That's my friend **Kim**. **K-I-M**.", optionsVi: ["Tên bạn của Tom là Kim (K-I-M)", "Tên bạn của Tom là Pat (P-A-T)", "Tên bạn của Tom là Ben (B-E-N)"], answerVi: "Tên bạn của Tom là Kim (K-I-M)" },
          { id: "ST4_L2_C2", start: 64.0, end: 73.0, scriptEn: "How old is your friend? She's **seven**.", optionsVi: ["Kim 10 tuổi (ten)", "Kim 7 tuổi (seven)", "Kim 20 tuổi (twenty)"], answerVi: "Kim 7 tuổi (seven)" },
          { id: "ST4_L2_C3", start: 81.0, end: 95.0, isNameSpelling: true, spellWord: "Bean", scriptEn: "Where do you live, Tom? In a house in **Bean** Street. **B-E-A-N**.", optionsVi: ["Tom sống ở đường Flower (F-L-O-W-E-R)", "Tom sống ở đường Bean (B-E-A-N)", "Tom sống ở đường Plane (P-L-A-N-E)"], answerVi: "Tom sống ở đường Bean (B-E-A-N)" },
          { id: "ST4_L2_C4", start: 105.0, end: 113.0, scriptEn: "What number is your house? It's number **twenty**.", optionsVi: ["Nhà Tom số 20 (twenty)", "Nhà Tom số 10 (ten)", "Nhà Tom số 7 (seven)"], answerVi: "Nhà Tom số 20 (twenty)" },
          { id: "ST4_L2_C5", start: 122.0, end: 136.0, isNameSpelling: true, spellWord: "Pat", scriptEn: "This is me and my sister. What's her name? It's **Pat**. **P-A-T**.", optionsVi: ["Tên em gái Tom là Kim (K-I-M)", "Tên em gái Tom là Anna (A-N-N-A)", "Tên em gái Tom là Pat (P-A-T)"], answerVi: "Tên em gái Tom là Pat (P-A-T)" }
        ],
        questions: [
          { id: "ST4_L2_1", type: "input", isNameSpelling: true, spellWord: "Kim", audioSegment: { start: 43.0, end: 55.0 }, prompt: "1. What is Tom's **friend's** name?", script: "That's my friend **Kim** (**K-I-M**).", answer: "Kim", altAnswers: ["kim"] },
          { id: "ST4_L2_2", type: "input", audioSegment: { start: 64.0, end: 73.0 }, prompt: "2. How old is Tom's **friend**?", script: "She's **seven**.", answer: "7", altAnswers: ["seven"] },
          { id: "ST4_L2_3", type: "input", isNameSpelling: true, spellWord: "Bean", audioSegment: { start: 81.0, end: 95.0 }, prompt: "3. What is the name of Tom's **street**? → _____ Street", script: "In a house in **Bean** Street (**B-E-A-N**).", answer: "Bean", altAnswers: ["bean"] },
          { id: "ST4_L2_4", type: "input", audioSegment: { start: 105.0, end: 113.0 }, prompt: "4. What **number** is Tom's house?", script: "It's number **twenty**.", answer: "20", altAnswers: ["twenty"] },
          { id: "ST4_L2_5", type: "input", isNameSpelling: true, spellWord: "Pat", audioSegment: { start: 122.0, end: 136.0 }, prompt: "5. What is Tom's **sister's** name?", script: "It's **Pat** (**P-A-T**).", answer: "Pat", altAnswers: ["pat"] }
        ]
      },
      {
        part: 3,
        title: "Part 3: Listen and tick (✓) A, B or C",
        instruction: "Bước 1: Nghe hiểu 5 đoạn hội thoại MP3 gốc. Qua Bước 1 sẽ mở khóa 3 thẻ hình A, B, C để bấm chọn trực tiếp!",
        audioUrl: "audio/succeed_t4_L_p3.mp3",
        fallbackSpeech: "1. Ben's grandfather wears a green shirt and no glasses. 2. Sue's bag is red. 3. Bill is having sausage and peas. 4. Jill is getting new trousers. 5. The story is about fishing.",
        step1Clips: [
          { id: "ST4_L3_C1", start: 49.0, end: 67.0, scriptEn: "Is that your grandfather in the purple shirt? No, he's wearing a **green shirt**. Has he got glasses? **No, he hasn't**.", optionsVi: ["Ông của Ben mặc áo tím", "Ông của Ben mặc áo xanh lá và không đeo kính", "Ông của Ben mặc áo xanh lá và có đeo kính"], answerVi: "Ông của Ben mặc áo xanh lá và không đeo kính" },
          { id: "ST4_L3_C2", start: 73.0, end: 98.0, scriptEn: "The green one? No. Is the blue bag yours? Yes, blue is nice, but the **red bag** is mine.", optionsVi: ["Cặp của Sue màu xanh lá (green bag)", "Cặp của Sue màu xanh dương (blue bag)", "Cặp của Sue màu đỏ (red bag)"], answerVi: "Cặp của Sue màu đỏ (red bag)" },
          { id: "ST4_L3_C3", start: 105.0, end: 118.0, scriptEn: "Are you having fish? No. Are you having a sausage? Yes, I'm having a **sausage and peas**.", optionsVi: ["Bữa tối của Bill là xúc xích và đậu Hà Lan", "Bữa tối của Bill là cá", "Bữa tối của Bill là xúc xích và khoai tây chiên"], answerVi: "Bữa tối của Bill là xúc xích và đậu Hà Lan" },
          { id: "ST4_L3_C4", start: 125.0, end: 140.0, scriptEn: "Are you getting a new skirt? No. Shoes? No, I'm getting **new trousers**.", optionsVi: ["Jill mua một chiếc váy mới (dress)", "Jill mua một chiếc quần dài mới (trousers)", "Jill mua đôi giày mới (shoes)"], answerVi: "Jill mua một chiếc quần dài mới (trousers)" },
          { id: "ST4_L3_C5", start: 147.0, end: 165.0, scriptEn: "Is it a story about badminton? No. Baseball? No, it's a story about **fishing**.", optionsVi: ["Câu chuyện nói về cầu lông (badminton)", "Câu chuyện nói về bóng chày (baseball)", "Câu chuyện nói về câu cá (fishing)"], answerVi: "Câu chuyện nói về câu cá (fishing)" }
        ],
        questions: [
          { id: "ST4_L3_1", audioSegment: { start: 41.0, end: 67.0 }, prompt: "1. Which is **Ben's grandfather**?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t4_L_p3_q1_A.png" }, { letter: "B", src: "images/scenes/succeed_t4_L_p3_q1_B.png" }, { letter: "C", src: "images/scenes/succeed_t4_L_p3_q1_C.png" }], options: ["A", "B", "C"], answer: "B", script: "He's wearing a **green shirt** and **no glasses**." },
          { id: "ST4_L3_2", audioSegment: { start: 67.0, end: 98.0 }, prompt: "2. Which is **Sue's bag**?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t4_L_p3_q2_A.png" }, { letter: "B", src: "images/scenes/succeed_t4_L_p3_q2_B.png" }, { letter: "C", src: "images/scenes/succeed_t4_L_p3_q2_C.png" }], options: ["A", "B", "C"], answer: "C", script: "The **red bag** is mine." },
          { id: "ST4_L3_3", audioSegment: { start: 98.0, end: 118.0 }, prompt: "3. What is **Bill** having for dinner?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t4_L_p3_q3_A.png" }, { letter: "B", src: "images/scenes/succeed_t4_L_p3_q3_B.png" }, { letter: "C", src: "images/scenes/succeed_t4_L_p3_q3_C.png" }], options: ["A", "B", "C"], answer: "A", script: "I'm having a **sausage and peas**." },
          { id: "ST4_L3_4", audioSegment: { start: 118.0, end: 140.0 }, prompt: "4. What's **Jill** getting?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t4_L_p3_q4_A.png" }, { letter: "B", src: "images/scenes/succeed_t4_L_p3_q4_B.png" }, { letter: "C", src: "images/scenes/succeed_t4_L_p3_q4_C.png" }], options: ["A", "B", "C"], answer: "B", script: "I'm getting **new trousers**." },
          { id: "ST4_L3_5", audioSegment: { start: 140.0, end: 165.0 }, prompt: "5. What's the **story** about?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t4_L_p3_q5_A.png" }, { letter: "B", src: "images/scenes/succeed_t4_L_p3_q5_B.png" }, { letter: "C", src: "images/scenes/succeed_t4_L_p3_q5_C.png" }], options: ["A", "B", "C"], answer: "C", script: "It's a story about **fishing**." }
        ]
      },
      {
        part: 4,
        title: "Part 4: Listen and colour the pears (Tô màu 5 quả lê)",
        instruction: "Bước 1: Nghe hiểu vị trí & màu sắc 5 quả lê từ MP3 gốc. Qua Bước 1 sẽ mở khóa tranh tô màu!",
        audioUrl: "audio/succeed_t4_L_p4.mp3",
        sceneKey: "succeed_t4_L_p4",
        idPrefix: "ST4_L4",
        fallbackSpeech: "1. Colour the pear between the train and the armchair green. 2. Colour the pear on the basketball red. 3. Colour the pear on the cat's tail black. 4. Colour the pear in the hat purple. 5. Colour the pear under the television orange.",
        step1Clips: [
          { id: "ST4_L4_C1", start: 42.0, end: 60.0, scriptEn: "Can you see the pear **between the train and the armchair**? Colour it **green**.", optionsVi: ["Tô màu XANH LÁ (green) quả lê giữa tàu hỏa và ghế bành", "Tô màu ĐỎ (red) quả lê giữa tàu hỏa và ghế bành", "Tô màu CAM (orange) quả lê dưới tivi"], answerVi: "Tô màu XANH LÁ (green) quả lê giữa tàu hỏa và ghế bành" },
          { id: "ST4_L4_C2", start: 75.0, end: 88.0, scriptEn: "Find the pear **on the basketball**. Colour it **red**, please.", optionsVi: ["Tô màu ĐEN (black) quả lê trên bóng rổ", "Tô màu ĐỎ (red) quả lê trên quả bóng rổ", "Tô màu TÍM (purple) quả lê trong mũ"], answerVi: "Tô màu ĐỎ (red) quả lê trên quả bóng rổ" },
          { id: "ST4_L4_C3", start: 103.0, end: 118.0, scriptEn: "Do you see the cat? There's a pear **on its tail**. Colour the pear on the cat's tail **black**.", optionsVi: ["Tô màu ĐEN (black) quả lê trên đuôi con mèo", "Tô màu XANH LÁ (green) quả lê trên đuôi con mèo", "Tô màu CAM (orange) quả lê trên đuôi con mèo"], answerVi: "Tô màu ĐEN (black) quả lê trên đuôi con mèo" },
          { id: "ST4_L4_C4", start: 133.0, end: 145.0, scriptEn: "Can you find the pear **in the hat**? Colour it **purple**.", optionsVi: ["Tô màu ĐỎ (red) quả lê trong chiếc mũ", "Tô màu TÍM (purple) quả lê trong chiếc mũ", "Tô màu ĐEN (black) quả lê trong chiếc mũ"], answerVi: "Tô màu TÍM (purple) quả lê trong chiếc mũ" },
          { id: "ST4_L4_C5", start: 159.0, end: 172.0, scriptEn: "Now colour the pear **under the television** **orange**.", optionsVi: ["Tô màu CAM (orange) quả lê dưới chiếc tivi", "Tô màu TÍM (purple) quả lê dưới chiếc tivi", "Tô màu XANH LÁ (green) quả lê dưới chiếc tivi"], answerVi: "Tô màu CAM (orange) quả lê dưới chiếc tivi" }
        ],
        questions: [
          { id: "ST4_L4_1", type: "svg_colour", audioSegment: { start: 42.0, end: 60.0 }, prompt: "Câu 1: Tô màu quả lê **số 1** trên tranh", script: "Colour the pear **between the train and the armchair** **green**.", answer: "green" },
          { id: "ST4_L4_2", type: "svg_colour", audioSegment: { start: 75.0, end: 88.0 }, prompt: "Câu 2: Tô màu quả lê **số 2** trên tranh", script: "Colour the pear **on the basketball** **red**.", answer: "red" },
          { id: "ST4_L4_3", type: "svg_colour", audioSegment: { start: 103.0, end: 118.0 }, prompt: "Câu 3: Tô màu quả lê **số 3** trên tranh", script: "Colour the pear **on the cat's tail** **black**.", answer: "black" },
          { id: "ST4_L4_4", type: "svg_colour", audioSegment: { start: 133.0, end: 145.0 }, prompt: "Câu 4: Tô màu quả lê **số 4** trên tranh", script: "Colour the pear **in the hat** **purple**.", answer: "purple" },
          { id: "ST4_L4_5", type: "svg_colour", audioSegment: { start: 159.0, end: 172.0 }, prompt: "Câu 5: Tô màu quả lê **số 5** trên tranh", script: "Colour the pear **under the television** **orange**.", answer: "orange" }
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
          { id: "ST4_RW1_1", type: "tickcross", image: "images/scenes/succeed_t4_RW_p1_1.png", prompt: "1. This is a handbag.", answer: "tick" },
          { id: "ST4_RW1_2", type: "tickcross", image: "images/scenes/succeed_t4_RW_p1_2.png", prompt: "2. This is a watch.", answer: "cross" },
          { id: "ST4_RW1_3", type: "tickcross", image: "images/scenes/succeed_t4_RW_p1_3.png", prompt: "3. These are apples.", answer: "cross" },
          { id: "ST4_RW1_4", type: "tickcross", image: "images/scenes/succeed_t4_RW_p1_4.png", prompt: "4. This is a robot.", answer: "tick" },
          { id: "ST4_RW1_5", type: "tickcross", image: "images/scenes/succeed_t4_RW_p1_5.png", prompt: "5. This is a train.", answer: "tick" }
        ]
      },
      {
        part: 2,
        title: "Part 2: Look and read. Write YES or NO (Birthday Party Room)",
        instruction: "Bước 1: Hiểu nghĩa 5 câu nhận định trước (ẩn tranh). Đạt ≥80% sẽ mở khóa Bước 2 để nhìn tranh chọn YES / NO!",
        sceneImage: "images/scenes/succeed_t4_RW_p2.png",
        step1Title: "🔒 Bước 1 / 2: Hiểu đúng nghĩa từng câu nhận định (đạt ≥80% để mở khóa tranh bữa tiệc)",
        step2ButtonText: "🔓 Tiếp tục → Mở khóa Bước 2: Nhìn tranh chọn YES/NO",
        step1Prep: [
          { id: "T4_RW2_P1", promptEn: "There are two boys in the room.", audioEn: "There are two boys in the room.", optionsVi: ["Có hai bạn trai ở trong phòng.", "Có ba bạn gái ở trong phòng.", "Có hai chú chó ở trong phòng."], answerVi: "Có hai bạn trai ở trong phòng." },
          { id: "T4_RW2_P2", promptEn: "The boy with the black hair is taking a photo.", audioEn: "The boy with the black hair is taking a photo.", optionsVi: ["Cậu bé tóc đen đang đọc sách.", "Cậu bé tóc đen đang chụp ảnh.", "Cậu bé tóc đen đang ăn bánh."], answerVi: "Cậu bé tóc đen đang chụp ảnh." },
          { id: "T4_RW2_P3", promptEn: "The man is playing with a dog.", audioEn: "The man is playing with a dog.", optionsVi: ["Người đàn ông đang tung hứng bóng.", "Người đàn ông đang ngủ trên ghế.", "Người đàn ông đang chơi với một chú chó."], answerVi: "Người đàn ông đang chơi với một chú chó." },
          { id: "T4_RW2_P4", promptEn: "There are three lamps in the room.", audioEn: "There are three lamps in the room.", optionsVi: ["Có ba cái đèn ở trong phòng.", "Có một cái đèn ở trong phòng.", "Có ba cái bàn ở trong phòng."], answerVi: "Có ba cái đèn ở trong phòng." },
          { id: "T4_RW2_P5", promptEn: "The girl in the pink dress is holding a mouse.", audioEn: "The girl in the pink dress is holding a mouse.", optionsVi: ["Bạn gái mặc váy tím đang đội quyển sách.", "Bạn gái mặc váy hồng đang cầm một chú chuột.", "Bạn gái mặc váy cam đang nhảy múa."], answerVi: "Bạn gái mặc váy hồng đang cầm một chú chuột." }
        ],
        questions: [
          { id: "ST4_RW2_1", type: "yesno", prompt: "1. There are two boys in the room.", answer: "no" },
          { id: "ST4_RW2_2", type: "yesno", prompt: "2. The boy with the black hair is taking a photo.", answer: "yes" },
          { id: "ST4_RW2_3", type: "yesno", prompt: "3. The man is playing with a dog.", answer: "no" },
          { id: "ST4_RW2_4", type: "yesno", prompt: "4. There are three lamps in the room.", answer: "no" },
          { id: "ST4_RW2_5", type: "yesno", prompt: "5. The girl in the pink dress is holding a mouse.", answer: "yes" }
        ]
      },
      {
        part: 3,
        title: "Part 3: Spelling – Furniture (Look at the pictures and write the words)",
        instruction: "Nhìn tranh đồ dùng trong nhà và gõ đúng từ tiếng Anh.",
        questions: [
          { id: "ST4_RW3_1", type: "input", image: "images/scenes/succeed_t4_RW_p3_1.png", prompt: "1. (a, s, f, o)", answer: "sofa" },
          { id: "ST4_RW3_2", type: "input", image: "images/scenes/succeed_t4_RW_p3_2.png", prompt: "2. (m, p, a, l)", answer: "lamp" },
          { id: "ST4_RW3_3", type: "input", image: "images/scenes/succeed_t4_RW_p3_3.png", prompt: "3. (r, r, m, i, o, r)", answer: "mirror" },
          { id: "ST4_RW3_4", type: "input", image: "images/scenes/succeed_t4_RW_p3_4.png", prompt: "4. (t, h, a, b)", answer: "bath" },
          { id: "ST4_RW3_5", type: "input", image: "images/scenes/succeed_t4_RW_p3_5.png", prompt: "5. (e, k, d, s)", answer: "desk" }
        ]
      },
      {
        part: 4,
        title: "Part 4: Read this. Choose a word from the box (Cats)",
        instruction: "Bước 1: Hoàn thành Phần 1A (kho từ) + Phần 1B (hiểu nghĩa từng câu đầy đủ). Đạt ≥80% sẽ mở khóa Bước 2 để gõ trực tiếp vào đoạn văn!",
        sceneImage: "images/scenes/succeed_t4_RW_p4.png",
        step1Title: "🔒 Bước 1 / 2: Phần 1A (Kho từ) + Phần 1B (Hiểu nghĩa từng câu đầy đủ) — Đạt ≥80% để mở khóa Bước 2",
        step2ButtonText: "🔓 Tiếp tục → Mở khóa Bước 2: Nhìn Kho từ & Gõ vào đoạn văn",
        step1Prep: [
          { id: "T4_RW4_A1", section: "1A", sectionTitle: "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ", promptEn: "sofa", audioEn: "sofa", optionsVi: ["ghế sofa", "cái đuôi", "đài radio"], answerVi: "ghế sofa" },
          { id: "T4_RW4_A2", section: "1A", promptEn: "fish", audioEn: "fish", optionsVi: ["sữa", "cá", "đôi tai"], answerVi: "cá" },
          { id: "T4_RW4_A3", section: "1A", promptEn: "milk", audioEn: "milk", optionsVi: ["sữa", "những chú chó", "ngôi nhà"], answerVi: "sữa" },
          { id: "T4_RW4_A4", section: "1A", promptEn: "dogs", audioEn: "dogs", optionsVi: ["cá", "ghế sofa", "những chú chó"], answerVi: "những chú chó" },
          { id: "T4_RW4_A5", section: "1A", promptEn: "tail", audioEn: "tail", optionsVi: ["cái đuôi", "đôi tai", "đài radio"], answerVi: "cái đuôi" },
          { id: "T4_RW4_B1", section: "1B", sectionTitle: "Phần 1B – Hiểu nghĩa từng câu đầy đủ (vẫn để trống phần cần điền)", promptEn: "They are good friends. **They like sleeping on the ___**.", audioEn: "They are good friends. They like sleeping on it.", optionsVi: ["Chúng là những người bạn tốt. Chúng thích ngủ trên ...", "Chúng thích chạy ngoài đường.", "Chúng không thích ngủ."], answerVi: "Chúng là những người bạn tốt. Chúng thích ngủ trên ..." },
          { id: "T4_RW4_B2", section: "1B", promptEn: "Cats **eat ___ and mice**.", audioEn: "Cats eat food and mice.", optionsVi: ["Mèo ăn ... và chuột.", "Mèo uống nước cam và ăn táo.", "Mèo chơi bóng với trẻ em."], answerVi: "Mèo ăn ... và chuột." },
          { id: "T4_RW4_B3", section: "1B", promptEn: "Their **favourite drink is ___**.", audioEn: "Their favourite drink is white.", optionsVi: ["Đồ ăn yêu thích của chúng là bánh mì.", "Đồ uống yêu thích của chúng là ...", "Đồ chơi yêu thích của chúng là bóng."], answerVi: "Đồ uống yêu thích của chúng là ..." },
          { id: "T4_RW4_B4", section: "1B", promptEn: "They like playing with the children **but they don't like ___**.", audioEn: "They like playing with the children but they don't like them.", optionsVi: ["Chúng thích chơi với trẻ em nhưng không thích ...", "Chúng thích đi học cùng trẻ em.", "Chúng không thích chơi với trẻ em."], answerVi: "Chúng thích chơi với trẻ em nhưng không thích ..." },
          { id: "T4_RW4_B5", section: "1B", promptEn: "Cats have black, white or brown hair on their body and **a long ___**.", audioEn: "Cats have black, white or brown hair on their body and a long part.", optionsVi: ["Mèo có bộ lông đen, trắng hoặc nâu và một ... dài.", "Mèo có đôi cánh lớn để bay.", "Mèo có màu xanh dương."], answerVi: "Mèo có bộ lông đen, trắng hoặc nâu và một ... dài." }
        ],
        wordBank: [
          { word: "house", image: "images/vocab/wb_t4_house.png", isExample: true },
          { word: "ears", image: "images/vocab/wb_t4_ears.png" },
          { word: "sofa", image: "images/vocab/wb_t4_sofa.png" },
          { word: "tail", image: "images/vocab/wb_t4_tail.png" },
          { word: "milk", image: "images/vocab/wb_t4_milk.png" },
          { word: "fish", image: "images/vocab/wb_t4_fish.png" },
          { word: "dogs", image: "images/vocab/wb_t4_dogs.png" },
          { word: "radio", image: "images/vocab/wb_t4_radio.png" }
        ],
        passage: "Cats are small, funny animals. Many people have a cat in their <b>house</b>. They are good friends. They like sleeping on the <b>(1) _____</b>. Cats eat <b>(2) _____</b> and mice. Their favourite drink is <b>(3) _____</b>. They like playing with the children but they don't like <b>(4) _____</b>. Cats have black, white or brown hair on their body and a long <b>(5) _____</b>.",
        questions: [
          { id: "ST4_RW4_1", type: "input", isWordBankInput: true, prompt: "Chỗ trống (1)", answer: "sofa" },
          { id: "ST4_RW4_2", type: "input", isWordBankInput: true, prompt: "Chỗ trống (2)", answer: "fish" },
          { id: "ST4_RW4_3", type: "input", isWordBankInput: true, prompt: "Chỗ trống (3)", answer: "milk" },
          { id: "ST4_RW4_4", type: "input", isWordBankInput: true, prompt: "Chỗ trống (4)", answer: "dogs" },
          { id: "ST4_RW4_5", type: "input", isWordBankInput: true, prompt: "Chỗ trống (5)", answer: "tail" }
        ]
      },
      {
        part: 5,
        title: "Part 5: Story Pictures – On the Beach (Write ONE-word answers)",
        instruction: "Bước 1: Hiểu nghĩa 5 câu hỏi tiếng Anh trước. Đạt ≥80% sẽ mở khóa 3 tranh câu chuyện để trả lời 1 từ!",
        storyImages: [
          { src: "images/scenes/succeed_t4_RW_p5_1.png", label: "Picture 1 (Tranh 1)" },
          { src: "images/scenes/succeed_t4_RW_p5_2.png", label: "Picture 2 (Tranh 2)" },
          { src: "images/scenes/succeed_t4_RW_p5_3.png", label: "Picture 3 (Tranh 3)" }
        ],
        step1Title: "🔒 Bước 1 / 2: Hiểu đúng nghĩa của từng câu hỏi (đạt ≥80% để mở khóa 3 tranh câu chuyện)",
        step1Prep: [
          { id: "T4_RW5_P1", promptEn: "Where is the bird?", optionsVi: ["Con chim đang ở đâu?", "Con chim màu gì?", "Có mấy con chim?"], answerVi: "Con chim đang ở đâu?" },
          { id: "T4_RW5_P2", promptEn: "What's the bird doing now?", optionsVi: ["Con chim bay đi đâu?", "Con chim bây giờ đang làm gì?", "Con chim ăn gì?"], answerVi: "Con chim bây giờ đang làm gì?" },
          { id: "T4_RW5_P3", promptEn: "What's the boy throwing?", optionsVi: ["Cậu bé đang ném cái gì?", "Cậu bé đang mặc áo màu gì?", "Cậu bé đang trèo đi đâu?"], answerVi: "Cậu bé đang ném cái gì?" },
          { id: "T4_RW5_P4", promptEn: "What are the men in the boat doing?", optionsVi: ["Chiếc thuyền màu gì?", "Hai người đàn ông trên thuyền đang làm gì?", "Hai người đàn ông ngồi ở đâu?"], answerVi: "Hai người đàn ông trên thuyền đang làm gì?" },
          { id: "T4_RW5_P5", promptEn: "What are the children playing with?", optionsVi: ["Các bạn nhỏ đang chơi với cái gì?", "Các bạn nhỏ đang bơi ở đâu?", "Các bạn nhỏ đang ăn gì?"], answerVi: "Các bạn nhỏ đang chơi với cái gì?" }
        ],
        questions: [
          { id: "ST4_RW5_1", type: "input", prompt: "1. Where is the bird? (Picture 1) → on a _____", answer: "tree" },
          { id: "ST4_RW5_2", type: "input", prompt: "2. What's the bird doing now? (Picture 2) → _____", answer: "singing" },
          { id: "ST4_RW5_3", type: "input", prompt: "3. What's the boy throwing? (Picture 2) → a _____", answer: "coconut" },
          { id: "ST4_RW5_4", type: "input", prompt: "4. What are the men in the boat doing? (Picture 3) → _____", answer: "fishing" },
          { id: "ST4_RW5_5", type: "input", prompt: "5. What are the children playing with? (Picture 3) → a _____", answer: "ball" }
        ]
      }
    ]
  },

  speaking: {
    interactive: {
      sceneImage: "images/scenes/succeed_t4_S_scene.png",
      hotspots: {
        two_boys: { x: 31, y: 74, r: 18, rh: 24, label: "two boys" },
        frog:     { x: 87, y: 90, r: 10, rh: 12, label: "frog" },
        bird:     { x: 47, y: 29, r: 10, rh: 12, label: "bird" },
        dog:      { x: 61, y: 61, r: 14, rh: 18, label: "dog" },
        boy_water:{ x: 76, y: 82, r: 16, rh: 18, label: "boy in the water" },
        man_bike: { x: 73, y: 47, r: 18, rh: 26, label: "man on the motorbike" }
      },
      pointHotspotKeys: ["two_boys", "frog", "bird", "dog", "boy_water", "man_bike"],
      dropZones: {
        under_chair:            { x: 16, y: 48 },
        in_front_of_cat:        { x: 27, y: 89 },
        between_lorry_motorbike:{ x: 36, y: 70 }
      },
      part1Cards: [
        { id: "lizard",     label: "lizard",     image: "images/scenes/obj_t4_lizard.png" },
        { id: "kite",       label: "kite",       image: "images/scenes/obj_t4_kite.png" },
        { id: "mango",      label: "mango",      image: "images/scenes/obj_t4_mango.png" },
        { id: "snake",      label: "snake",      image: "images/scenes/obj_t4_snake.png" },
        { id: "robot",      label: "robot",      image: "images/scenes/obj_t4_robot.png" },
        { id: "elephant",   label: "elephant",   image: "images/scenes/obj_t4_elephant.png" },
        { id: "basketball", label: "basketball", image: "images/scenes/obj_t4_basketball.png" },
        { id: "pineapple",  label: "pineapple",  image: "images/scenes/obj_t4_pineapple.png" }
      ],
      steps: [
        { id: "SP_INTRO", partLabel: "Mở đầu (Intro)", mode: "speak", examinerEn: "Hello. My name's Ms Smith. What's your name?", questionVi: "Xin chào. Tên cô là Ms Smith. Tên con là gì?", backupEn: "What's your name?", evalType: "open", topic: "name", sampleAnswer: "Hello! My name's Minh Anh." },
        { id: "SP_P1_INTRO", partLabel: "Part 1: Park Scene (Giới thiệu)", mode: "scene_intro", highlightKey: "two_boys", examinerEn: "Look at this. This is a park. It's a nice park. Here are two boys.", hintVi: "Quan sát bức tranh công viên và hai bạn trai đang chơi bóng rổ rồi bấm Tiếp tục." },
        { id: "SP_P1_FROG", partLabel: "Part 1: Chạm đồ vật trên tranh (1/2)", mode: "point_scene", targetKey: "frog", examinerEn: "Where's the frog?", questionVi: "Con ếch ở đâu?", backupEn: "Is this the frog?", hintVi: "Chạm trực tiếp vào con ếch xanh trên bàn tròn." },
        { id: "SP_P1_BIRD", partLabel: "Part 1: Chạm đồ vật trên tranh (2/2)", mode: "point_scene", targetKey: "bird", examinerEn: "Where's the bird?", questionVi: "Con chim ở đâu?", backupEn: "Is this the bird?", hintVi: "Chạm trực tiếp vào chú chim vàng đậu trên mái nhà bên phải." },
        { id: "SP_P1_LIZARD", partLabel: "Part 1: Thẻ đồ vật 1/3 – Lizard", mode: "pick_and_place", cardId: "lizard", dropZoneKey: "under_chair", pickExaminerEn: "Now look at these. Which is the lizard?", pickHintVi: "Tìm và chạm đúng thẻ con thằn lằn (lizard) trong 8 thẻ.", placeExaminerEn: "I'm putting the lizard on the table. Now you put the lizard under the chair.", placeBackupEn: "Where's the chair? Under the chair.", placeHintVi: "Kéo thả thẻ thằn lằn đặt dưới cái ghế bên phải." },
        { id: "SP_P1_KITE", partLabel: "Part 1: Thẻ đồ vật 2/3 – Kite", mode: "pick_and_place", cardId: "kite", dropZoneKey: "in_front_of_cat", pickExaminerEn: "Which is the kite?", pickHintVi: "Tìm và chạm đúng thẻ con diều (kite) trong 8 thẻ.", placeExaminerEn: "Put the kite in front of the cat.", placeBackupEn: "Where's the cat? In front of the cat.", placeHintVi: "Kéo thả thẻ con diều đặt phía trước con mèo ở góc phải dưới." },
        { id: "SP_P1_MANGO", partLabel: "Part 1: Thẻ đồ vật 3/3 – Mango", mode: "pick_and_place", cardId: "mango", dropZoneKey: "between_lorry_motorbike", pickExaminerEn: "Which is the mango?", pickHintVi: "Tìm và chạm đúng thẻ quả xoài (mango) trong 8 thẻ.", placeExaminerEn: "Put the mango between the lorry and the motorbike.", placeBackupEn: "Where are the lorry and the motorbike? Between the lorry and the motorbike.", placeHintVi: "Kéo thả thẻ quả xoài đặt giữa xe tải xanh và xe máy." },
        { id: "SP_P2_DOG_1", partLabel: "Part 2: Chi tiết tranh (Dog – Câu 1/3)", mode: "scene_speak", highlightKey: "dog", examinerEn: "Now, what's this?", questionVi: "Đây là con gì?", backupEn: "Is it a dog?", evalType: "fixed", keywords: ["dog", "dogs", "puppy"], sampleAnswer: "It's a dog." },
        { id: "SP_P2_DOG_2", partLabel: "Part 2: Chi tiết tranh (Dog – Câu 2/3)", mode: "scene_speak", highlightKey: "dog", examinerEn: "What colour is it?", questionVi: "Nó màu gì?", backupEn: "Is it black?", evalType: "fixed", keywords: ["black"], sampleAnswer: "It's black." },
        { id: "SP_P2_DOG_3", partLabel: "Part 2: Chi tiết tranh (Dog – Câu 3/3)", mode: "scene_speak", highlightKey: "dog", examinerEn: "How many dogs are there?", questionVi: "Có bao nhiêu con chó?", backupEn: "Are there two? Three?", evalType: "fixed", keywords: ["three", "3"], sampleAnswer: "Three. / There are three dogs." },
        { id: "SP_P2_BOYWATER", partLabel: "Part 2: Chi tiết tranh (Boy in water)", mode: "scene_speak", highlightKey: "boy_water", examinerEn: "What's the boy doing?", questionVi: "Cậu bé dưới nước đang làm gì?", backupEn: "Is the boy swimming?", evalType: "fixed", keywords: ["swim", "swimming"], sampleAnswer: "He's swimming." },
        { id: "SP_P2_MAN", partLabel: "Part 2: Chi tiết tranh (Man on motorbike)", mode: "scene_speak", highlightKey: "man_bike", examinerEn: "Tell me about this man.", questionVi: "Hãy kể cho cô nghe về người đàn ông đi xe máy.", backupEn: "What's the man doing? What's he wearing?", evalType: "describe", keywords: ["motorbike", "bike", "riding", "ride", "driving", "blue", "trousers", "jeans", "brown", "jacket", "bag", "helmet", "man", "he is", "he's", "wearing"], sampleAnswer: "He's riding a motorbike. He's wearing blue trousers." },
        { id: "SP_P3_SNAKE_1", partLabel: "Part 3.1: Object Card – Snake (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t4_snake.png", examinerEn: "What's this?", questionVi: "Đây là con gì?", backupEn: "Is it a snake?", evalType: "fixed", keywords: ["snake", "snakes"], sampleAnswer: "It's a snake." },
        { id: "SP_P3_SNAKE_2", partLabel: "Part 3.1: Object Card – Snake (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t4_snake.png", examinerEn: "Do you like snakes?", questionVi: "Con có thích rắn không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "No, I don't." },
        { id: "SP_P3_SNAKE_3", partLabel: "Part 3.1: Object Card – Snake (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t4_snake.png", examinerEn: "What animals are there in your garden?", questionVi: "Trong vườn nhà con có những con vật nào?", backupEn: "Do you have a cat or birds?", evalType: "open", topic: "animal", sampleAnswer: "There is a cat / There are birds." },
        { id: "SP_P3_ROBOT_1", partLabel: "Part 3.2: Object Card – Robot (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t4_robot.png", examinerEn: "What's this?", questionVi: "Đây là cái gì?", backupEn: "Is it a robot?", evalType: "fixed", keywords: ["robot", "robots"], sampleAnswer: "It's a robot." },
        { id: "SP_P3_ROBOT_2", partLabel: "Part 3.2: Object Card – Robot (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t4_robot.png", examinerEn: "Have you got a robot?", questionVi: "Con có rô-bốt đồ chơi không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I have. / No, I haven't." },
        { id: "SP_P3_ROBOT_3", partLabel: "Part 3.2: Object Card – Robot (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t4_robot.png", examinerEn: "What are your favourite toys?", questionVi: "Đồ chơi yêu thích của con là gì?", backupEn: "Do you like trains or dolls?", evalType: "open", topic: "name", sampleAnswer: "My favourite toys are trains / dolls / robots." },
        { id: "SP_P3_ELEP_1", partLabel: "Part 3.3: Object Card – Elephant (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t4_elephant.png", examinerEn: "What's this?", questionVi: "Đây là con gì?", backupEn: "Is it an elephant?", evalType: "fixed", keywords: ["elephant", "elephants"], sampleAnswer: "It's an elephant." },
        { id: "SP_P3_ELEP_2", partLabel: "Part 3.3: Object Card – Elephant (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t4_elephant.png", examinerEn: "Do you like elephants?", questionVi: "Con có thích voi không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do." },
        { id: "SP_P3_ELEP_3", partLabel: "Part 3.3: Object Card – Elephant (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t4_elephant.png", examinerEn: "What animals are there in the zoo?", questionVi: "Ở sở thú có những con vật nào?", backupEn: "Are there giraffes or zebras?", evalType: "open", topic: "animal", sampleAnswer: "There are giraffes, zebras and monkeys." },
        { id: "SP_P3_BBALL_1", partLabel: "Part 3.4: Object Card – Basketball (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t4_basketball.png", examinerEn: "What's this?", questionVi: "Đây là quả gì?", backupEn: "Is it a basketball?", evalType: "fixed", keywords: ["basketball", "ball"], sampleAnswer: "It's a basketball." },
        { id: "SP_P3_BBALL_2", partLabel: "Part 3.4: Object Card – Basketball (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t4_basketball.png", examinerEn: "Do you play basketball?", questionVi: "Con có chơi bóng rổ không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do. / No, I don't." },
        { id: "SP_P3_BBALL_3", partLabel: "Part 3.4: Object Card – Basketball (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t4_basketball.png", examinerEn: "Which sport do you like playing?", questionVi: "Con thích chơi môn thể thao nào?", backupEn: "Do you like badminton or football?", evalType: "open", topic: "sport", sampleAnswer: "I like playing badminton / football." },
        { id: "SP_P4_1", partLabel: "Part 4: Câu hỏi cá nhân (Câu 1/3)", mode: "speak", examinerEn: "Now, do you like eating sweets?", questionVi: "Con có thích ăn kẹo không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do." },
        { id: "SP_P4_2", partLabel: "Part 4: Câu hỏi cá nhân (Câu 2/3)", mode: "speak", examinerEn: "What do you eat on your birthday?", questionVi: "Vào ngày sinh nhật con ăn món gì?", backupEn: "Do you eat cake?", evalType: "open", topic: "food", sampleAnswer: "I eat birthday cake and pizza." },
        { id: "SP_P4_3", partLabel: "Part 4: Câu hỏi cá nhân (Câu 3/3)", mode: "speak", examinerEn: "Where do you go on your birthday?", questionVi: "Vào ngày sinh nhật con đi đâu?", backupEn: "Do you go to the park?", evalType: "open", topic: "place", sampleAnswer: "I go to the park / restaurant with my family." },
        { id: "SP_CLOSING", partLabel: "Kết thúc Speaking", mode: "closing", examinerEn: "OK. Thank you. Goodbye.", sampleAnswer: "Thank you. Goodbye!" }
      ]
    },
    parts: []
  }
};

window.SUCCEED_TEST_5 = {
  id: "SUCCEED_T5",
  series: "Succeed in Starters (8 Practice Tests)",
  seriesKey: "succeed",
  name: "Succeed in Starters – Test 5 (Full MP3 + 2D chuẩn gốc)",
  subtitle: "School Yard • The Fish • Living Room Speaking (100% đúng sách & MP3 gốc)",
  badge: "⭐ Chuẩn MP3 gốc",

  listening: {
    parts: [
      {
        part: 1,
        title: "Part 1: Listen and draw lines (School Classmates)",
        instruction: "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để nối tên 5 bạn học ở sân trường!",
        audioUrl: "audio/succeed_t5_L_p1.mp3",
        sceneKey: "succeed_t5_L_p1",
        idPrefix: "ST5_L1",
        fallbackSpeech: "1. Lucy wears a yellow jacket holding lots of books. 2. Pat wears blue jeans and a pink shirt next to a red and yellow ball. 3. Matt wears a brown T-shirt and jeans. 4. Grace has long brown hair holding a blue book. 5. Anna wears a blue and green dress and blue shoes.",
        step1Clips: [
          { id: "ST5_L1_C1", start: 81.0, end: 103.0, scriptEn: "Who's that girl? She's wearing a **yellow jacket**. Her name's **Lucy**. She's **holding a lot of books**.", optionsVi: ["Lucy là bạn gái mặc áo khoác vàng đang ôm nhiều sách", "Lucy là bạn gái mặc áo hồng đứng cạnh quả bóng", "Lucy là bạn gái mặc váy xanh dương và xanh lá"], answerVi: "Lucy là bạn gái mặc áo khoác vàng đang ôm nhiều sách" },
          { id: "ST5_L1_C2", start: 103.0, end: 126.0, scriptEn: "Who's that girl standing next to a **red and yellow ball**? She's wearing **blue jeans and a pink shirt**. That's **Pat**.", optionsVi: ["Pat là bạn gái ôm sách màu xanh dương", "Pat là bạn gái mặc áo hồng quần bò đứng cạnh bóng đỏ vàng", "Pat là bạn gái mặc áo khoác vàng"], answerVi: "Pat là bạn gái mặc áo hồng quần bò đứng cạnh bóng đỏ vàng" },
          { id: "ST5_L1_C3", start: 126.0, end: 146.0, scriptEn: "Can you see the boy in the **brown T-shirt**? Is he wearing **jeans**? Yes. His name's **Matt**.", optionsVi: ["Matt là cậu bé đội mũ đứng cạnh bóng đá", "Matt là cậu bé mặc áo vàng đeo ba lô", "Matt là cậu bé mặc áo thun nâu và quần bò"], answerVi: "Matt là cậu bé mặc áo thun nâu và quần bò" },
          { id: "ST5_L1_C4", start: 146.0, end: 169.0, scriptEn: "Who's the girl with **long, brown hair**? Is she **holding a blue book**? Yes. That's my friend **Grace**.", optionsVi: ["Grace là bạn gái tóc nâu dài đang cầm sách màu xanh dương", "Grace là bạn gái mặc áo khoác vàng", "Grace là bạn gái đi giày xanh dương"], answerVi: "Grace là bạn gái tóc nâu dài đang cầm sách màu xanh dương" },
          { id: "ST5_L1_C5", start: 169.0, end: 189.0, scriptEn: "Who's that girl wearing a **blue and green dress** and **blue shoes**? Her name's **Anna**.", optionsVi: ["Anna là bạn gái mặc áo hồng quần bò", "Anna là bạn gái mặc váy kẻ xanh dương xanh lá và đi giày xanh", "Anna là bạn gái tóc nâu dài mặc áo đỏ"], answerVi: "Anna là bạn gái mặc váy kẻ xanh dương xanh lá và đi giày xanh" }
        ],
        questions: [
          { id: "ST5_L1_1", type: "svg_match", audioSegment: { start: 81.0, end: 103.0 }, prompt: "Câu 1: Nối tên vào bạn **số 1** (yellow jacket, holding books)", script: "Her name's **Lucy**, wearing a **yellow jacket**.", answer: "Lucy" },
          { id: "ST5_L1_2", type: "svg_match", audioSegment: { start: 103.0, end: 126.0 }, prompt: "Câu 2: Nối tên vào bạn **số 2** (pink shirt, blue jeans, red & yellow ball)", script: "That's **Pat**, next to the red and yellow ball.", answer: "Pat" },
          { id: "ST5_L1_3", type: "svg_match", audioSegment: { start: 126.0, end: 146.0 }, prompt: "Câu 3: Nối tên vào bạn **số 3** (boy in brown T-shirt & jeans)", script: "His name's **Matt**, in the **brown T-shirt**.", answer: "Matt" },
          { id: "ST5_L1_4", type: "svg_match", audioSegment: { start: 146.0, end: 169.0 }, prompt: "Câu 4: Nối tên vào bạn **số 4** (long brown hair, blue book)", script: "That's **Grace**, holding a **blue book**.", answer: "Grace" },
          { id: "ST5_L1_5", type: "svg_match", audioSegment: { start: 169.0, end: 189.0 }, prompt: "Câu 5: Nối tên vào bạn **số 5** (blue and green dress, blue shoes)", script: "Her name's **Anna**, wearing a **blue and green dress**.", answer: "Anna" }
        ]
      },
      {
        part: 2,
        title: "Part 2: Listen and write a name or a number (Ben's Pictures)",
        instruction: "Bước 1: Nghe hiểu từng câu thoại về Nick và em gái May. Qua Bước 1 sẽ mở khóa ô điền Tên / Số!",
        audioUrl: "audio/succeed_t5_L_p2.mp3",
        fallbackSpeech: "1. Nick, N-I-C-K. 2. Ten years old. 3. Three birds. 4. May, M-A-Y. 5. Six years old.",
        step1Clips: [
          { id: "ST5_L2_C1", start: 47.0, end: 62.0, isNameSpelling: true, spellWord: "Nick", scriptEn: "Is this a picture of your friend? Yes, that's **Nick**. **N-I-C-K**.", optionsVi: ["Tên bạn của Ben là Nick (N-I-C-K)", "Tên bạn của Ben là Jill (J-I-L-L)", "Tên bạn của Ben là May (M-A-Y)"], answerVi: "Tên bạn của Ben là Nick (N-I-C-K)" },
          { id: "ST5_L2_C2", start: 71.0, end: 79.0, scriptEn: "How old is your friend? He's **ten**.", optionsVi: ["Nick 6 tuổi (six)", "Nick 10 tuổi (ten)", "Nick 4 tuổi (four)"], answerVi: "Nick 10 tuổi (ten)" },
          { id: "ST5_L2_C3", start: 85.0, end: 104.0, scriptEn: "How many birds has he got? He's got **three** birds.", optionsVi: ["Nick có 3 chú chim (three)", "Nick có 6 chú chim (six)", "Nick có 10 chú chim (ten)"], answerVi: "Nick có 3 chú chim (three)" },
          { id: "ST5_L2_C4", start: 112.0, end: 126.0, isNameSpelling: true, spellWord: "May", scriptEn: "Who's in this picture? That's Nick's sister, **May**. **M-A-Y**.", optionsVi: ["Em gái Nick tên là Jill (J-I-L-L)", "Em gái Nick tên là May (M-A-Y)", "Em gái Nick tên là Lucy (L-U-C-Y)"], answerVi: "Em gái Nick tên là May (M-A-Y)" },
          { id: "ST5_L2_C5", start: 135.0, end: 145.0, scriptEn: "How old is May? She's **six**.", optionsVi: ["May 3 tuổi (three)", "May 10 tuổi (ten)", "May 6 tuổi (six)"], answerVi: "May 6 tuổi (six)" }
        ],
        questions: [
          { id: "ST5_L2_1", type: "input", isNameSpelling: true, spellWord: "Nick", audioSegment: { start: 47.0, end: 62.0 }, prompt: "1. What is Ben's **friend's** name?", script: "That's **Nick** (**N-I-C-K**).", answer: "Nick", altAnswers: ["nick"] },
          { id: "ST5_L2_2", type: "input", audioSegment: { start: 71.0, end: 79.0 }, prompt: "2. How old is **Nick**?", script: "He's **ten**.", answer: "10", altAnswers: ["ten"] },
          { id: "ST5_L2_3", type: "input", audioSegment: { start: 85.0, end: 104.0 }, prompt: "3. How many **birds** has Nick got?", script: "He's got **three** birds.", answer: "3", altAnswers: ["three"] },
          { id: "ST5_L2_4", type: "input", isNameSpelling: true, spellWord: "May", audioSegment: { start: 112.0, end: 126.0 }, prompt: "4. What is Nick's **sister's** name?", script: "That's Nick's sister **May** (**M-A-Y**).", answer: "May", altAnswers: ["may"] },
          { id: "ST5_L2_5", type: "input", audioSegment: { start: 135.0, end: 145.0 }, prompt: "5. How old is **May**?", script: "She's **six**.", answer: "6", altAnswers: ["six"] }
        ]
      },
      {
        part: 3,
        title: "Part 3: Listen and tick (✓) A, B or C",
        instruction: "Bước 1: Nghe hiểu 5 đoạn hội thoại MP3 gốc. Qua Bước 1 sẽ mở khóa 3 thẻ hình A, B, C để bấm chọn trực tiếp!",
        audioUrl: "audio/succeed_t5_L_p3.mp3",
        fallbackSpeech: "1. Sam is going to the beach. 2. Tom wants an apple for breakfast. 3. Dan's sister is reading a book in the garden. 4. Ann is kicking the ball. 5. Alex is listening to his sister playing the piano.",
        step1Clips: [
          { id: "ST5_L3_C1", start: 62.0, end: 78.0, scriptEn: "Are you going to school? No. Are you going to the park? No, I'm going to the **beach**.", optionsVi: ["Sam đang đi học (school)", "Sam đang đi công viên (park)", "Sam đang đi biển (beach)"], answerVi: "Sam đang đi biển (beach)" },
          { id: "ST5_L3_C2", start: 84.0, end: 105.0, scriptEn: "The egg? No, that's for your brother. You can have an apple or some beans. I want an **apple**.", optionsVi: ["Tom ăn một quả táo (apple) cho bữa sáng", "Tom ăn trứng (eggs) cho bữa sáng", "Tom ăn đậu (beans) cho bữa sáng"], answerVi: "Tom ăn một quả táo (apple) cho bữa sáng" },
          { id: "ST5_L3_C3", start: 111.0, end: 126.0, scriptEn: "Is she in the dining room? No, she's in the **garden**. Is she playing badminton? No, she's **reading a book**.", optionsVi: ["Chị của Dan đang chơi cầu lông", "Chị của Dan đang đọc sách ở ngoài vườn", "Chị của Dan đang ở phòng ăn"], answerVi: "Chị của Dan đang đọc sách ở ngoài vườn" },
          { id: "ST5_L3_C4", start: 133.0, end: 152.0, scriptEn: "I'm not throwing it and I'm not bouncing it. I'm **kicking the ball** to her.", optionsVi: ["Ann đang ném bóng (throwing the ball)", "Ann đang đá bóng (kicking the ball)", "Ann đang đập bóng (bouncing the ball)"], answerVi: "Ann đang đá bóng (kicking the ball)" },
          { id: "ST5_L3_C5", start: 159.0, end: 180.0, scriptEn: "Is it the radio? No. Is your brother playing the guitar? No, it's my sister. She's **playing the piano**.", optionsVi: ["Alex đang nghe chị chơi đàn piano", "Alex đang nghe đài radio", "Alex đang nghe anh chơi đàn ghi-ta"], answerVi: "Alex đang nghe chị chơi đàn piano" }
        ],
        questions: [
          { id: "ST5_L3_1", audioSegment: { start: 55.0, end: 78.0 }, prompt: "1. Where is **Sam** going?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t5_L_p3_q1_A.png" }, { letter: "B", src: "images/scenes/succeed_t5_L_p3_q1_B.png" }, { letter: "C", src: "images/scenes/succeed_t5_L_p3_q1_C.png" }], options: ["A", "B", "C"], answer: "C", script: "I'm going to the **beach**." },
          { id: "ST5_L3_2", audioSegment: { start: 78.0, end: 105.0 }, prompt: "2. Which is **Tom's breakfast**?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t5_L_p3_q2_A.png" }, { letter: "B", src: "images/scenes/succeed_t5_L_p3_q2_B.png" }, { letter: "C", src: "images/scenes/succeed_t5_L_p3_q2_C.png" }], options: ["A", "B", "C"], answer: "A", script: "I want an **apple**." },
          { id: "ST5_L3_3", audioSegment: { start: 105.0, end: 126.0 }, prompt: "3. Where is **Dan's sister**?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t5_L_p3_q3_A.png" }, { letter: "B", src: "images/scenes/succeed_t5_L_p3_q3_B.png" }, { letter: "C", src: "images/scenes/succeed_t5_L_p3_q3_C.png" }], options: ["A", "B", "C"], answer: "B", script: "She's in the **garden**, **reading a book**." },
          { id: "ST5_L3_4", audioSegment: { start: 126.0, end: 152.0 }, prompt: "4. What is **Ann** doing with the ball?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t5_L_p3_q4_A.png" }, { letter: "B", src: "images/scenes/succeed_t5_L_p3_q4_B.png" }, { letter: "C", src: "images/scenes/succeed_t5_L_p3_q4_C.png" }], options: ["A", "B", "C"], answer: "B", script: "I'm **kicking the ball** to her." },
          { id: "ST5_L3_5", audioSegment: { start: 152.0, end: 180.0 }, prompt: "5. What is **Alex** listening to?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t5_L_p3_q5_A.png" }, { letter: "B", src: "images/scenes/succeed_t5_L_p3_q5_B.png" }, { letter: "C", src: "images/scenes/succeed_t5_L_p3_q5_C.png" }], options: ["A", "B", "C"], answer: "A", script: "My sister is **playing the piano**." }
        ]
      },
      {
        part: 4,
        title: "Part 4: Listen and colour the flowers (Tô màu 5 bông hoa)",
        instruction: "Bước 1: Nghe hiểu vị trí & màu sắc 5 bông hoa từ MP3 gốc. Qua Bước 1 sẽ mở khóa tranh tô màu!",
        audioUrl: "audio/succeed_t5_L_p4.mp3",
        sceneKey: "succeed_t5_L_p4",
        idPrefix: "ST5_L4",
        fallbackSpeech: "1. Colour the flower in the girl's hand yellow. 2. Colour the flower behind the boy with the toy train green. 3. Colour the flower under the tree blue. 4. Colour the flower in front of the dog orange. 5. Colour the flower in the bird's mouth purple.",
        step1Clips: [
          { id: "ST5_L4_C1", start: 46.0, end: 61.0, scriptEn: "Do you see the girl on the grass? She's got a **flower in her hand**. Colour it **yellow**.", optionsVi: ["Tô màu VÀNG (yellow) bông hoa trên tay bạn gái", "Tô màu XANH LÁ (green) bông hoa trên tay bạn gái", "Tô màu TÍM (purple) bông hoa trên miệng chim"], answerVi: "Tô màu VÀNG (yellow) bông hoa trên tay bạn gái" },
          { id: "ST5_L4_C2", start: 76.0, end: 90.0, scriptEn: "Can you find the flower **behind the boy with the toy train**? Colour it **green**.", optionsVi: ["Tô màu CAM (orange) bông hoa sau cậu bé chơi tàu hỏa", "Tô màu XANH LÁ (green) bông hoa phía sau cậu bé có tàu hỏa", "Tô màu XANH DƯƠNG (blue) bông hoa dưới cây"], answerVi: "Tô màu XANH LÁ (green) bông hoa phía sau cậu bé có tàu hỏa" },
          { id: "ST5_L4_C3", start: 105.0, end: 117.0, scriptEn: "Can I colour the flower **under the tree**? Colour it **blue**.", optionsVi: ["Tô màu XANH DƯƠNG (blue) bông hoa dưới gốc cây", "Tô màu VÀNG (yellow) bông hoa dưới gốc cây", "Tô màu TÍM (purple) bông hoa dưới gốc cây"], answerVi: "Tô màu XANH DƯƠNG (blue) bông hoa dưới gốc cây" },
          { id: "ST5_L4_C4", start: 131.0, end: 145.0, scriptEn: "Now colour the flower **in front of the dog** **orange**.", optionsVi: ["Tô màu XANH LÁ (green) bông hoa trước chú chó", "Tô màu CAM (orange) bông hoa phía trước chú chó", "Tô màu VÀNG (yellow) bông hoa trước chú chó"], answerVi: "Tô màu CAM (orange) bông hoa phía trước chú chó" },
          { id: "ST5_L4_C5", start: 160.0, end: 175.0, scriptEn: "The bird on the tree has a **flower in its mouth**. Colour that flower **purple**.", optionsVi: ["Tô màu TÍM (purple) bông hoa trong mỏ con chim", "Tô màu CAM (orange) bông hoa trong mỏ con chim", "Tô màu XANH DƯƠNG (blue) bông hoa trong mỏ con chim"], answerVi: "Tô màu TÍM (purple) bông hoa trong mỏ con chim" }
        ],
        questions: [
          { id: "ST5_L4_1", type: "svg_colour", audioSegment: { start: 46.0, end: 61.0 }, prompt: "Câu 1: Tô màu bông hoa **số 1** (in the girl's hand)", script: "Colour the flower **in her hand** **yellow**.", answer: "yellow" },
          { id: "ST5_L4_2", type: "svg_colour", audioSegment: { start: 76.0, end: 90.0 }, prompt: "Câu 2: Tô màu bông hoa **số 2** (behind the boy with the toy train)", script: "Colour the flower **behind the boy** **green**.", answer: "green" },
          { id: "ST5_L4_3", type: "svg_colour", audioSegment: { start: 105.0, end: 117.0 }, prompt: "Câu 3: Tô màu bông hoa **số 3** (under the tree)", script: "Colour the flower **under the tree** **blue**.", answer: "blue" },
          { id: "ST5_L4_4", type: "svg_colour", audioSegment: { start: 131.0, end: 145.0 }, prompt: "Câu 4: Tô màu bông hoa **số 4** (in front of the dog)", script: "Colour the flower **in front of the dog** **orange**.", answer: "orange" },
          { id: "ST5_L4_5", type: "svg_colour", audioSegment: { start: 160.0, end: 175.0 }, prompt: "Câu 5: Tô màu bông hoa **số 5** (in the bird's mouth)", script: "Colour the flower **in the bird's mouth** **purple**.", answer: "purple" }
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
          { id: "ST5_RW1_1", type: "tickcross", image: "images/scenes/succeed_t5_RW_p1_1.png", prompt: "1. This is a desk.", answer: "cross" },
          { id: "ST5_RW1_2", type: "tickcross", image: "images/scenes/succeed_t5_RW_p1_2.png", prompt: "2. This is a teacher.", answer: "tick" },
          { id: "ST5_RW1_3", type: "tickcross", image: "images/scenes/succeed_t5_RW_p1_3.png", prompt: "3. This is a television.", answer: "cross" },
          { id: "ST5_RW1_4", type: "tickcross", image: "images/scenes/succeed_t5_RW_p1_4.png", prompt: "4. These are donkeys.", answer: "cross" },
          { id: "ST5_RW1_5", type: "tickcross", image: "images/scenes/succeed_t5_RW_p1_5.png", prompt: "5. This is a lamp.", answer: "tick" }
        ]
      },
      {
        part: 2,
        title: "Part 2: Look and read. Write YES or NO (At the Zoo)",
        instruction: "Bước 1: Hiểu nghĩa 5 câu nhận định trước (ẩn tranh). Đạt ≥80% sẽ mở khóa Bước 2 để nhìn tranh chọn YES / NO!",
        sceneImage: "images/scenes/succeed_t5_RW_p2.png",
        step1Title: "🔒 Bước 1 / 2: Hiểu đúng nghĩa từng câu nhận định (đạt ≥80% để mở khóa tranh sở thú)",
        step2ButtonText: "🔓 Tiếp tục → Mở khóa Bước 2: Nhìn tranh chọn YES/NO",
        step1Prep: [
          { id: "T5_RW2_P1", promptEn: "The animals at the zoo are sleeping.", audioEn: "The animals at the zoo are sleeping.", optionsVi: ["Các con vật ở sở thú đang ngủ.", "Các con vật ở sở thú đang ăn.", "Các con vật ở sở thú đang bơi."], answerVi: "Các con vật ở sở thú đang ngủ." },
          { id: "T5_RW2_P2", promptEn: "There are three crocodiles.", audioEn: "There are three crocodiles.", optionsVi: ["Có hai con voi.", "Có ba con cá sấu.", "Có bốn con chuột."], answerVi: "Có ba con cá sấu." },
          { id: "T5_RW2_P3", promptEn: "The mice are eating tomatoes.", audioEn: "The mice are eating tomatoes.", optionsVi: ["Những con chuột đang ăn cà chua.", "Những con chuột đang uống sữa.", "Những con chuột đang chạy."], answerVi: "Những con chuột đang ăn cà chua." },
          { id: "T5_RW2_P4", promptEn: "There are three girls in the picture.", audioEn: "There are three girls in the picture.", optionsVi: ["Có hai bạn trai trong tranh.", "Có ba bạn gái trong bức tranh.", "Có một bạn gái đang đứng."], answerVi: "Có ba bạn gái trong bức tranh." },
          { id: "T5_RW2_P5", promptEn: "The birds on the tree are singing.", audioEn: "The birds on the tree are singing.", optionsVi: ["Những chú chim trên cây đang hót.", "Những chú chim đang ngủ.", "Những chú chim đang ăn hạt."], answerVi: "Những chú chim trên cây đang hót." }
        ],
        questions: [
          { id: "ST5_RW2_1", type: "yesno", prompt: "1. The animals at the zoo are sleeping.", answer: "no" },
          { id: "ST5_RW2_2", type: "yesno", prompt: "2. There are three crocodiles.", answer: "yes" },
          { id: "ST5_RW2_3", type: "yesno", prompt: "3. The mice are eating tomatoes.", answer: "no" },
          { id: "ST5_RW2_4", type: "yesno", prompt: "4. There are three girls in the picture.", answer: "no" },
          { id: "ST5_RW2_5", type: "yesno", prompt: "5. The birds on the tree are singing.", answer: "yes" }
        ]
      },
      {
        part: 3,
        title: "Part 3: Spelling – Family (Look at the pictures and write the words)",
        instruction: "Nhìn tranh thành viên gia đình và gõ đúng từ tiếng Anh.",
        questions: [
          { id: "ST5_RW3_1", type: "input", image: "images/scenes/succeed_t5_RW_p3_1.png", prompt: "1. (l, i, d, c, h)", answer: "child" },
          { id: "ST5_RW3_2", type: "input", image: "images/scenes/succeed_t5_RW_p3_2.png", prompt: "2. (b, y, a, b)", answer: "baby" },
          { id: "ST5_RW3_3", type: "input", image: "images/scenes/succeed_t5_RW_p3_3.png", prompt: "3. (m, a, y, f, i, l)", answer: "family" },
          { id: "ST5_RW3_4", type: "input", image: "images/scenes/succeed_t5_RW_p3_4.png", prompt: "4. (o, r, t, m, e, h)", answer: "mother" },
          { id: "ST5_RW3_5", type: "input", image: "images/scenes/succeed_t5_RW_p3_5.png", prompt: "5. (p, r, a, d, g, a, n)", answer: "grandpa" }
        ]
      },
      {
        part: 4,
        title: "Part 4: Read this. Choose a word from the box (The Fish)",
        instruction: "Bước 1: Hoàn thành Phần 1A (kho từ) + Phần 1B (hiểu nghĩa từng câu đầy đủ). Đạt ≥80% sẽ mở khóa Bước 2 để gõ trực tiếp vào đoạn văn!",
        sceneImage: "images/scenes/succeed_t5_RW_p4.png",
        step1Title: "🔒 Bước 1 / 2: Phần 1A (Kho từ) + Phần 1B (Hiểu nghĩa từng câu đầy đủ) — Đạt ≥80% để mở khóa Bước 2",
        step2ButtonText: "🔓 Tiếp tục → Mở khóa Bước 2: Nhìn Kho từ & Gõ vào đoạn văn",
        step1Prep: [
          { id: "T5_RW4_A1", section: "1A", sectionTitle: "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ", promptEn: "house", audioEn: "house", optionsVi: ["ngôi nhà", "bãi biển", "đôi mắt"], answerVi: "ngôi nhà" },
          { id: "T5_RW4_A2", section: "1A", promptEn: "beach", audioEn: "beach", optionsVi: ["bãi biển", "cái đuôi", "những con ếch"], answerVi: "bãi biển" },
          { id: "T5_RW4_A3", section: "1A", promptEn: "frogs", audioEn: "frogs", optionsVi: ["những con rô-bốt", "những con ếch", "đôi chân"], answerVi: "những con ếch" },
          { id: "T5_RW4_A4", section: "1A", promptEn: "tail", audioEn: "tail", optionsVi: ["cái đuôi", "đôi mắt", "ngôi nhà"], answerVi: "cái đuôi" },
          { id: "T5_RW4_A5", section: "1A", promptEn: "eyes", audioEn: "eyes", optionsVi: ["đôi chân", "bãi biển", "đôi mắt"], answerVi: "đôi mắt" },
          { id: "T5_RW4_B1", section: "1B", sectionTitle: "Phần 1B – Hiểu nghĩa từng câu đầy đủ (vẫn để trống phần cần điền)", promptEn: "Some people **have fish at their ___**.", audioEn: "Some people have fish at their place.", optionsVi: ["Một số người nuôi cá ở ... của họ.", "Một số người không thích ăn cá.", "Cá có thể đi bộ trên đường."], answerVi: "Một số người nuôi cá ở ... của họ." },
          { id: "T5_RW4_B2", section: "1B", promptEn: "People **go to the ___** and they can **see lots of fish at the sea**.", audioEn: "People go there and they can see lots of fish at the sea.", optionsVi: ["Mọi người đến ... và có thể thấy rất nhiều cá ở biển.", "Mọi người đến trường học để câu cá.", "Cá sống ở trên cây."], answerVi: "Mọi người đến ... và có thể thấy rất nhiều cá ở biển." },
          { id: "T5_RW4_B3", section: "1B", promptEn: "**Their friends are ___** but some cats like eating fish.", audioEn: "Their friends are small green animals, but some cats like eating fish.", optionsVi: ["Bạn của chúng là ... nhưng một số con mèo thích ăn cá.", "Bạn của chúng là những con mèo.", "Cá thích ăn thịt mèo."], answerVi: "Bạn của chúng là ... nhưng một số con mèo thích ăn cá." },
          { id: "T5_RW4_B4", section: "1B", promptEn: "They don't have arms or legs, but **they have a big ___**.", audioEn: "They don't have arms or legs, but they have a big part.", optionsVi: ["Chúng không có tay hay chân, nhưng chúng có một ... lớn.", "Chúng có bốn cái chân rất dài.", "Chúng có đôi cánh màu vàng."], answerVi: "Chúng không có tay hay chân, nhưng chúng có một ... lớn." },
          { id: "T5_RW4_B5", section: "1B", promptEn: "... and **two ___ on their face**.", audioEn: "And two things on their face.", optionsVi: ["... và hai ... ở trên khuôn mặt.", "... và hai cái mũ trên đầu.", "... và hai đôi giày."], answerVi: "... và hai ... ở trên khuôn mặt." }
        ],
        wordBank: [
          { word: "water", image: "images/vocab/wb_t5_water.png", isExample: true },
          { word: "frogs", image: "images/vocab/wb_t5_frogs.png" },
          { word: "legs", image: "images/vocab/wb_t5_legs.png" },
          { word: "beach", image: "images/vocab/wb_t5_beach.png" },
          { word: "house", image: "images/vocab/wb_t5_house.png" },
          { word: "eyes", image: "images/vocab/wb_t5_eyes.png" },
          { word: "tail", image: "images/vocab/wb_t5_tail.png" },
          { word: "robots", image: "images/vocab/wb_t5_robots.png" }
        ],
        passage: "Fish live in the <b>water</b>. They can be blue, grey, yellow, or green. They can swim but they can't stand or walk. Some people have fish at their <b>(1) _____</b>. People go to the <b>(2) _____</b> and they can see lots of fish at the sea. Their friends are <b>(3) _____</b> but some cats like eating fish. They don't have arms or legs, but they have a big <b>(4) _____</b> and two <b>(5) _____</b> on their face.",
        questions: [
          { id: "ST5_RW4_1", type: "input", isWordBankInput: true, prompt: "Chỗ trống (1)", answer: "house" },
          { id: "ST5_RW4_2", type: "input", isWordBankInput: true, prompt: "Chỗ trống (2)", answer: "beach" },
          { id: "ST5_RW4_3", type: "input", isWordBankInput: true, prompt: "Chỗ trống (3)", answer: "frogs" },
          { id: "ST5_RW4_4", type: "input", isWordBankInput: true, prompt: "Chỗ trống (4)", answer: "tail" },
          { id: "ST5_RW4_5", type: "input", isWordBankInput: true, prompt: "Chỗ trống (5)", answer: "eyes" }
        ]
      },
      {
        part: 5,
        title: "Part 5: Story Pictures – At the Park (Write ONE-word answers)",
        instruction: "Bước 1: Hiểu nghĩa 5 câu hỏi tiếng Anh trước. Đạt ≥80% sẽ mở khóa 3 tranh câu chuyện để trả lời 1 từ!",
        storyImages: [
          { src: "images/scenes/succeed_t5_RW_p5_1.png", label: "Picture 1 (Tranh 1)" },
          { src: "images/scenes/succeed_t5_RW_p5_2.png", label: "Picture 2 (Tranh 2)" },
          { src: "images/scenes/succeed_t5_RW_p5_3.png", label: "Picture 3 (Tranh 3)" }
        ],
        step1Title: "🔒 Bước 1 / 2: Hiểu đúng nghĩa của từng câu hỏi (đạt ≥80% để mở khóa 3 tranh câu chuyện)",
        step1Prep: [
          { id: "T5_RW5_P1", promptEn: "What's the girl with the brown hair eating?", optionsVi: ["Bạn gái tóc nâu đang ăn gì?", "Bạn gái tóc nâu đang ngồi đâu?", "Bạn gái tóc nâu mặc áo gì?"], answerVi: "Bạn gái tóc nâu đang ăn gì?" },
          { id: "T5_RW5_P2", promptEn: "What's under the table?", optionsVi: ["Cái gì ở trên bàn?", "Con gì ở dưới gầm bàn?", "Ai đang ngồi cạnh bàn?"], answerVi: "Con gì ở dưới gầm bàn?" },
          { id: "T5_RW5_P3", promptEn: "What colour is the man's T-shirt?", optionsVi: ["Áo thun của người đàn ông màu gì?", "Quần của người đàn ông màu gì?", "Người đàn ông đang cầm gì?"], answerVi: "Áo thun của người đàn ông màu gì?" },
          { id: "T5_RW5_P4", promptEn: "Where are the kites now?", optionsVi: ["Có mấy con diều?", "Những con diều bây giờ đang ở đâu?", "Những con diều màu gì?"], answerVi: "Những con diều bây giờ đang ở đâu?" },
          { id: "T5_RW5_P5", promptEn: "What's the man giving the children?", optionsVi: ["Người đàn ông đang đưa cho các bạn nhỏ cái gì?", "Người đàn ông đang đi đâu?", "Các bạn nhỏ đang làm gì?"], answerVi: "Người đàn ông đang đưa cho các bạn nhỏ cái gì?" }
        ],
        questions: [
          { id: "ST5_RW5_1", type: "input", prompt: "1. What's the girl with the brown hair eating? (Picture 1) → an _____", answer: "apple" },
          { id: "ST5_RW5_2", type: "input", prompt: "2. What's under the table? (Picture 2) → a _____", answer: "mouse" },
          { id: "ST5_RW5_3", type: "input", prompt: "3. What colour is the man's T-shirt? (Picture 2) → _____", answer: "blue" },
          { id: "ST5_RW5_4", type: "input", prompt: "4. Where are the kites now? (Picture 3) → on the _____", answer: "table" },
          { id: "ST5_RW5_5", type: "input", prompt: "5. What's the man giving the children? (Picture 3) → _____", answer: "ice cream", altAnswers: ["icecream", "ice-cream"] }
        ]
      }
    ]
  },

  speaking: {
    interactive: {
      sceneImage: "images/scenes/succeed_t5_S_scene.png",
      hotspots: {
        window:   { x: 24, y: 24, r: 22, rh: 28, label: "window" },
        sofa:     { x: 70, y: 32, r: 28, rh: 24, label: "sofa" },
        mat:      { x: 58, y: 76, r: 34, rh: 22, label: "mat" },
        car:      { x: 44, y: 65, r: 16, rh: 14, label: "car" },
        boy:      { x: 23, y: 35, r: 14, rh: 28, label: "boy" },
        girl_red: { x: 67, y: 65, r: 22, rh: 20, label: "girl in red trousers" }
      },
      pointHotspotKeys: ["window", "sofa", "mat", "car", "boy", "girl_red"],
      dropZones: {
        under_chair:       { x: 88, y: 60 },
        in_front_of_train: { x: 20, y: 88 },
        behind_girl_brown: { x: 76, y: 56 }
      },
      part1Cards: [
        { id: "doll",     label: "doll",     image: "images/scenes/obj_t5_doll.png" },
        { id: "baseball", label: "baseball", image: "images/scenes/obj_t5_baseball.png" },
        { id: "shoe",     label: "shoe",     image: "images/scenes/obj_t5_shoe.png" },
        { id: "dog",      label: "dog",      image: "images/scenes/obj_t5_dog.png" },
        { id: "tablet",   label: "tablet",   image: "images/scenes/obj_t5_tablet.png" },
        { id: "beans",    label: "beans",    image: "images/scenes/obj_t5_beans.png" },
        { id: "shell",    label: "shell",    image: "images/scenes/obj_t5_shell.png" },
        { id: "grapes",   label: "grapes",   image: "images/scenes/obj_t5_grapes.png" }
      ],
      steps: [
        { id: "SP_INTRO", partLabel: "Mở đầu (Intro)", mode: "speak", examinerEn: "Hello. My name's Ms Smith. What's your name?", questionVi: "Xin chào. Tên cô là Ms Smith. Tên con là gì?", backupEn: "What's your name?", evalType: "open", topic: "name", sampleAnswer: "Hello! My name's Minh Anh." },
        { id: "SP_P1_INTRO", partLabel: "Part 1: Living Room Scene (Giới thiệu)", mode: "scene_intro", highlightKey: "window", examinerEn: "Look at this. This is a living room. It's a nice living room. Here's a window.", hintVi: "Quan sát phòng khách và khung cửa sổ (window) được khoanh sáng rồi bấm Tiếp tục." },
        { id: "SP_P1_SOFA", partLabel: "Part 1: Chạm đồ vật trên tranh (1/2)", mode: "point_scene", targetKey: "sofa", examinerEn: "Where's the sofa?", questionVi: "Ghế sofa ở đâu?", backupEn: "Is this the sofa?", hintVi: "Chạm trực tiếp vào chiếc ghế sofa màu xanh lá bên phải." },
        { id: "SP_P1_MAT", partLabel: "Part 1: Chạm đồ vật trên tranh (2/2)", mode: "point_scene", targetKey: "mat", examinerEn: "Where's the mat?", questionVi: "Tấm thảm ở đâu?", backupEn: "Is this the mat?", hintVi: "Chạm trực tiếp vào tấm thảm màu tím ở giữa sàn nhà." },
        { id: "SP_P1_DOLL", partLabel: "Part 1: Thẻ đồ vật 1/3 – Doll", mode: "pick_and_place", cardId: "doll", dropZoneKey: "under_chair", pickExaminerEn: "Now look at these. Which is the doll?", pickHintVi: "Tìm và chạm đúng thẻ búp bê (doll) trong 8 thẻ.", placeExaminerEn: "I'm putting the doll next to the basketball. Now you put the doll under the chair.", placeBackupEn: "Where's the chair? Under the chair.", placeHintVi: "Kéo thả thẻ búp bê đặt dưới cái ghế bên trái tranh." },
        { id: "SP_P1_BASEBALL", partLabel: "Part 1: Thẻ đồ vật 2/3 – Baseball", mode: "pick_and_place", cardId: "baseball", dropZoneKey: "in_front_of_train", pickExaminerEn: "Which is the baseball?", pickHintVi: "Tìm và chạm đúng thẻ quả bóng chày (baseball) trong 8 thẻ.", placeExaminerEn: "Put the baseball in front of the train.", placeBackupEn: "Where's the train? In front of the train.", placeHintVi: "Kéo thả thẻ bóng chày đặt phía trước đoàn tàu đồ chơi (góc dưới bên trái)." },
        { id: "SP_P1_SHOE", partLabel: "Part 1: Thẻ đồ vật 3/3 – Shoe", mode: "pick_and_place", cardId: "shoe", dropZoneKey: "behind_girl_brown", pickExaminerEn: "Which is the shoe?", pickHintVi: "Tìm và chạm đúng thẻ chiếc giày (shoe) trong 8 thẻ.", placeExaminerEn: "Put the shoe behind the girl with brown hair.", placeBackupEn: "Where's the girl with brown hair? Behind this girl.", placeHintVi: "Kéo thả thẻ chiếc giày đặt phía sau bạn gái tóc nâu (bên trái)." },
        { id: "SP_P2_CAR_1", partLabel: "Part 2: Chi tiết tranh (Car – Câu 1/3)", mode: "scene_speak", highlightKey: "car", examinerEn: "Now, what's this?", questionVi: "Đây là cái gì?", backupEn: "Is it a car?", evalType: "fixed", keywords: ["car", "cars"], sampleAnswer: "It's a car." },
        { id: "SP_P2_CAR_2", partLabel: "Part 2: Chi tiết tranh (Car – Câu 2/3)", mode: "scene_speak", highlightKey: "car", examinerEn: "What colour is it?", questionVi: "Nó màu gì?", backupEn: "Is it blue?", evalType: "fixed", keywords: ["blue"], sampleAnswer: "It's blue." },
        { id: "SP_P2_CAR_3", partLabel: "Part 2: Chi tiết tranh (Car – Câu 3/3)", mode: "scene_speak", highlightKey: "car", examinerEn: "How many cars are there?", questionVi: "Có bao nhiêu chiếc ô tô trong tranh?", backupEn: "Are there three? Four?", evalType: "fixed", keywords: ["four", "4"], sampleAnswer: "Four. / There are four cars." },
        { id: "SP_P2_BOY", partLabel: "Part 2: Chi tiết tranh (Boy)", mode: "scene_speak", highlightKey: "boy", examinerEn: "What's the boy doing?", questionVi: "Cậu bé đang làm gì?", backupEn: "Is he painting a picture?", evalType: "fixed", keywords: ["paint", "painting", "draw", "drawing", "picture"], sampleAnswer: "He's painting a picture." },
        { id: "SP_P2_GIRL", partLabel: "Part 2: Chi tiết tranh (Girl)", mode: "scene_speak", highlightKey: "girl_red", examinerEn: "Tell me about this girl.", questionVi: "Hãy kể cho cô nghe về bạn gái tóc vàng nằm giữa sàn.", backupEn: "Where's she lying? What's she reading?", evalType: "describe", keywords: ["floor", "lying", "lie", "reading", "read", "book", "blonde", "yellow", "hair", "blue", "shirt", "red", "trousers", "girl", "she is", "she's", "wearing"], sampleAnswer: "She's lying on the floor. She's reading a book." },
        { id: "SP_P3_DOG_1", partLabel: "Part 3.1: Object Card – Dog (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t5_dog.png", examinerEn: "What's this?", questionVi: "Đây là con gì?", backupEn: "Is it a dog?", evalType: "fixed", keywords: ["dog", "dogs", "puppy"], sampleAnswer: "It's a dog." },
        { id: "SP_P3_DOG_2", partLabel: "Part 3.1: Object Card – Dog (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t5_dog.png", examinerEn: "Do you have a dog?", questionVi: "Con có nuôi chó không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do. / No, I don't." },
        { id: "SP_P3_DOG_3", partLabel: "Part 3.1: Object Card – Dog (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t5_dog.png", examinerEn: "What pets do your friends have?", questionVi: "Các bạn của con nuôi thú cưng gì?", backupEn: "Do they have cats or fish?", evalType: "open", topic: "animal", sampleAnswer: "They have cats and fish." },
        { id: "SP_P3_TAB_1", partLabel: "Part 3.2: Object Card – Tablet (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t5_tablet.png", examinerEn: "What's this?", questionVi: "Đây là cái gì?", backupEn: "Is it a tablet?", evalType: "fixed", keywords: ["tablet", "ipad"], sampleAnswer: "It's a tablet." },
        { id: "SP_P3_TAB_2", partLabel: "Part 3.2: Object Card – Tablet (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t5_tablet.png", examinerEn: "Can you have a tablet at school?", questionVi: "Con có được mang máy tính bảng đến trường không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "No, I can't." },
        { id: "SP_P3_TAB_3", partLabel: "Part 3.2: Object Card – Tablet (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t5_tablet.png", examinerEn: "Who in your family has got a tablet?", questionVi: "Trong gia đình con ai có máy tính bảng?", backupEn: "Has your father, mother, sister or brother got a tablet?", evalType: "open", topic: "people", sampleAnswer: "My father / mother has got a tablet." },
        { id: "SP_P3_BEANS_1", partLabel: "Part 3.3: Object Card – Beans (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t5_beans.png", examinerEn: "What are these?", questionVi: "Đây là những hạt gì?", backupEn: "Are these beans?", evalType: "fixed", keywords: ["bean", "beans", "pea", "peas"], sampleAnswer: "They're beans." },
        { id: "SP_P3_BEANS_2", partLabel: "Part 3.3: Object Card – Beans (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t5_beans.png", examinerEn: "Do you eat beans?", questionVi: "Con có ăn đậu không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do." },
        { id: "SP_P3_BEANS_3", partLabel: "Part 3.3: Object Card – Beans (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t5_beans.png", examinerEn: "Which is your favourite food?", questionVi: "Món ăn yêu thích nhất của con là gì?", backupEn: "Is rice or pizza your favourite food?", evalType: "open", topic: "food", sampleAnswer: "My favourite food is rice / chicken." },
        { id: "SP_P3_SHELL_1", partLabel: "Part 3.4: Object Card – Shell (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t5_shell.png", examinerEn: "What's this?", questionVi: "Đây là cái gì?", backupEn: "Is this a shell?", evalType: "fixed", keywords: ["shell", "shells", "seashell"], sampleAnswer: "It's a shell." },
        { id: "SP_P3_SHELL_2", partLabel: "Part 3.4: Object Card – Shell (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t5_shell.png", examinerEn: "Do you like shells?", questionVi: "Con có thích vỏ sò không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do." },
        { id: "SP_P3_SHELL_3", partLabel: "Part 3.4: Object Card – Shell (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t5_shell.png", examinerEn: "Where can you find a shell?", questionVi: "Con có thể tìm thấy vỏ sò ở đâu?", backupEn: "Can you find a shell on the beach?", evalType: "fixed", keywords: ["beach", "sea", "sand", "ocean"], sampleAnswer: "On the beach." },
        { id: "SP_P4_1", partLabel: "Part 4: Câu hỏi cá nhân (Câu 1/3)", mode: "speak", examinerEn: "Now, do you like eating sweets?", questionVi: "Con có thích ăn kẹo không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do." },
        { id: "SP_P4_2", partLabel: "Part 4: Câu hỏi cá nhân (Câu 2/3)", mode: "speak", examinerEn: "Which is your favourite fruit?", questionVi: "Loại trái cây yêu thích nhất của con là gì?", backupEn: "Is apple, pear or banana your favourite fruit?", evalType: "open", topic: "fruit", sampleAnswer: "My favourite fruit is banana / mango." },
        { id: "SP_P4_3", partLabel: "Part 4: Câu hỏi cá nhân (Câu 3/3)", mode: "speak", examinerEn: "Where do you eat dinner?", questionVi: "Con ăn bữa tối ở phòng nào?", backupEn: "Do you eat dinner in the dining room?", evalType: "fixed", keywords: ["dining", "kitchen", "living", "table", "home", "house", "room"], sampleAnswer: "In the dining room / kitchen." },
        { id: "SP_CLOSING", partLabel: "Kết thúc Speaking", mode: "closing", examinerEn: "OK. Thank you. Goodbye.", sampleAnswer: "Thank you. Goodbye!" }
      ]
    },
    parts: []
  }
};
