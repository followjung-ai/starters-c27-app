/**
 * SUCCEED IN STARTERS – TEST 2 & TEST 3 (GOLD STANDARD 100% CHÍNH XÁC TỪ SÁCH & MP3 GỐC)
 * - Listening Part 1-4: 2 bước khóa mở (Step 1 nghe lẻ câu thoại MP3 gốc + Step 2 tương tác nối dây / điền / 3 thẻ ảnh A-B-C / tô màu)
 * - Reading & Writing Part 1-5: 2 bước cho Part 2, Part 4 (1A+1B + Word Bank 2D + gõ inline trong đoạn văn), Part 5 (3 tranh câu chuyện)
 * - Speaking Part 1-4: Kịch bản Giám khảo tương tác 28 bước (Chạm Point + Kéo thả tự do 8 thẻ Object Cards + 1 câu/bước + SpeechRecognition chấm tự do)
 */
window.SUCCEED_TEST_2 = {
  id: "SUCCEED_T2",
  series: "Succeed in Starters (8 Practice Tests)",
  seriesKey: "succeed",
  name: "Succeed in Starters – Test 2 (Full MP3 + 2D chuẩn gốc)",
  subtitle: "Beach Party • The Chicken • Classroom Speaking (100% đúng sách & MP3 gốc)",
  badge: "⭐ Chuẩn MP3 gốc",

  listening: {
    parts: [
      {
        part: 1,
        title: "Part 1: Listen and draw lines (At the Beach)",
        instruction: "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để nối tên 5 bạn nhỏ trên bãi biển!",
        audioUrl: "audio/succeed_t2_L_p1.mp3",
        sceneKey: "succeed_t2_L_p1",
        idPrefix: "ST2_L1",
        fallbackSpeech: "1. Anna is in the sea, not swimming. 2. Grace is playing with an orange ball. 3. Sue is wearing a pink dress with her dog. 4. Mark is swimming very well. 5. Alex is wearing a brown hat and fishing.",
        step1Clips: [
          {
            id: "ST2_L1_C1", start: 76.9, end: 97.6,
            scriptEn: "Who's this girl? She's **in the sea**, but she **isn't swimming**. Her name's **Anna**.",
            optionsVi: ["Anna là bạn gái ở dưới biển nhưng không đang bơi", "Anna là bạn gái đang chơi bóng cam trên bãi cát", "Anna là bạn gái đang chơi với chú chó"],
            answerVi: "Anna là bạn gái ở dưới biển nhưng không đang bơi"
          },
          {
            id: "ST2_L1_C2", start: 97.9, end: 114.4,
            scriptEn: "And this is **Grace**. She's **playing with a ball**. Yes, she's got an **orange ball**.",
            optionsVi: ["Grace đang câu cá trên cầu gỗ", "Grace đang chơi với quả bóng màu cam", "Grace đang bơi rất giỏi"],
            answerVi: "Grace đang chơi với quả bóng màu cam"
          },
          {
            id: "ST2_L1_C3", start: 112.7, end: 135.5,
            scriptEn: "Who's the girl **with the dog**? She's wearing a **pink dress**. That's **Sue**.",
            optionsVi: ["Sue là bạn gái mặc váy hồng đang chơi với chú chó", "Sue là bạn gái cầm bóng bay xanh dương", "Sue là bạn gái đang bơi dưới biển"],
            answerVi: "Sue là bạn gái mặc váy hồng đang chơi với chú chó"
          },
          {
            id: "ST2_L1_C4", start: 132.9, end: 153.4,
            scriptEn: "That boy is **swimming very well**. The boy with **brown hair**? Yes, that's my cousin **Mark**.",
            optionsVi: ["Mark là cậu bé đội mũ nâu đang câu cá", "Mark là cậu bé cầm bóng bay xanh", "Mark là cậu bé tóc nâu đang bơi rất giỏi"],
            answerVi: "Mark là cậu bé tóc nâu đang bơi rất giỏi"
          },
          {
            id: "ST2_L1_C5", start: 151.7, end: 175.6,
            scriptEn: "And who's that boy? He's wearing a **brown hat**. His name's **Alex**. Alex likes **fishing**.",
            optionsVi: ["Alex là cậu bé đang bơi dưới biển", "Alex là cậu bé đội mũ nâu đang câu cá", "Alex là cậu bé đang chơi bóng cam"],
            answerVi: "Alex là cậu bé đội mũ nâu đang câu cá"
          }
        ],
        questions: [
          { id: "ST2_L1_1", type: "svg_match", audioSegment: { start: 76.9, end: 97.6 }, prompt: "Câu 1: Nối tên cho điểm số 1 trên tranh", script: "She's **in the sea**, not swimming. Her name's **Anna**.", answer: "Anna" },
          { id: "ST2_L1_2", type: "svg_match", audioSegment: { start: 97.9, end: 114.4 }, prompt: "Câu 2: Nối tên cho điểm số 2 trên tranh", script: "**Grace** has got an **orange ball**.", answer: "Grace" },
          { id: "ST2_L1_3", type: "svg_match", audioSegment: { start: 112.7, end: 135.5 }, prompt: "Câu 3: Nối tên cho điểm số 3 trên tranh", script: "That's **Sue** with her **dog**.", answer: "Sue" },
          { id: "ST2_L1_4", type: "svg_match", audioSegment: { start: 132.9, end: 153.4 }, prompt: "Câu 4: Nối tên cho điểm số 4 trên tranh", script: "That's **Mark**. He's **swimming**.", answer: "Mark" },
          { id: "ST2_L1_5", type: "svg_match", audioSegment: { start: 151.7, end: 175.6 }, prompt: "Câu 5: Nối tên cho điểm số 5 trên tranh", script: "His name's **Alex**. He likes **fishing**.", answer: "Alex" }
        ]
      },
      {
        part: 2,
        title: "Part 2: Listen and write a name or a number (Ben's Photos)",
        instruction: "Bước 1: Nghe hiểu từng câu hỏi về Ben, gia đình & bạn bè. Qua Bước 1 sẽ mở khóa ô điền Tên / Số!",
        audioUrl: "audio/succeed_t2_L_p2.mp3",
        fallbackSpeech: "1. Flower Street, F-L-O-W-E-R. 2. Two brothers. 3. Anna, A-N-N-A. 4. Eight years old. 5. Hugo, H-U-G-O.",
        step1Clips: [
          { id: "ST2_L2_C1", start: 51.7, end: 69.4, isNameSpelling: true, spellWord: "Flower", scriptEn: "Where do you live, Ben? In a house in **Flower** Street. **F-L-O-W-E-R**.", optionsVi: ["Ben sống ở đường Flower (F-L-O-W-E-R)", "Ben sống ở đường Park (P-A-R-K)", "Ben sống ở đường Green (G-R-E-E-N)"], answerVi: "Ben sống ở đường Flower (F-L-O-W-E-R)" },
          { id: "ST2_L2_C2", start: 76.7, end: 93.4, scriptEn: "Have you got many brothers and sisters? I've got **two** brothers.", optionsVi: ["Ben có 5 anh em trai (five)", "Ben có 2 anh/em trai (two)", "Ben không có anh em trai nào (no brothers)"], answerVi: "Ben có 2 anh/em trai (two)" },
          { id: "ST2_L2_C3", start: 99.7, end: 121.4, isNameSpelling: true, spellWord: "Anna", scriptEn: "What's her name? It's **Anna**. I can spell it. It's **A-N-N-A**.", optionsVi: ["Tên bạn của Ben là Grace (G-R-A-C-E)", "Tên bạn của Ben là Sue (S-U-E)", "Tên bạn của Ben là Anna (A-N-N-A)"], answerVi: "Tên bạn của Ben là Anna (A-N-N-A)" },
          { id: "ST2_L2_C4", start: 127.7, end: 145.4, scriptEn: "How old is Anna? She's **eight**.", optionsVi: ["Anna 8 tuổi (eight)", "Anna 6 tuổi (six)", "Anna 10 tuổi (ten)"], answerVi: "Anna 8 tuổi (eight)" },
          { id: "ST2_L2_C5", start: 151.7, end: 171.4, isNameSpelling: true, spellWord: "Hugo", scriptEn: "Is this your dog? Yes, his name's **Hugo**. **H-U-G-O**.", optionsVi: ["Tên chú chó là Sam (S-A-M)", "Tên chú chó là Hugo (H-U-G-O)", "Tên chú chó là Ben (B-E-N)"], answerVi: "Tên chú chó là Hugo (H-U-G-O)" }
        ],
        questions: [
          { id: "ST2_L2_1", type: "input", isNameSpelling: true, spellWord: "Flower", audioSegment: { start: 51.7, end: 69.4 }, prompt: "1. What is the name of Ben's street? → _____ Street", script: "In a house in **Flower** Street (**F-L-O-W-E-R**).", answer: "Flower", altAnswers: ["flower"] },
          { id: "ST2_L2_2", type: "input", audioSegment: { start: 76.7, end: 93.4 }, prompt: "2. How many **brothers** has Ben got?", script: "I've got **two** brothers.", answer: "2", altAnswers: ["two"] },
          { id: "ST2_L2_3", type: "input", isNameSpelling: true, spellWord: "Anna", audioSegment: { start: 99.7, end: 121.4 }, prompt: "3. What is Ben's **friend's** name?", script: "It's **Anna** (**A-N-N-A**).", answer: "Anna", altAnswers: ["anna"] },
          { id: "ST2_L2_4", type: "input", audioSegment: { start: 127.7, end: 145.4 }, prompt: "4. How old is **Anna**?", script: "She's **eight**.", answer: "8", altAnswers: ["eight"] },
          { id: "ST2_L2_5", type: "input", isNameSpelling: true, spellWord: "Hugo", audioSegment: { start: 151.7, end: 171.4 }, prompt: "5. What is Ben's **dog's** name?", script: "His name's **Hugo** (**H-U-G-O**).", answer: "Hugo", altAnswers: ["hugo"] }
        ]
      },
      {
        part: 3,
        title: "Part 3: Listen and tick (✓) A, B or C",
        instruction: "Bước 1: Nghe hiểu 5 đoạn hội thoại MP3 gốc. Qua Bước 1 sẽ mở khóa 3 thẻ hình A, B, C để bấm chọn trực tiếp!",
        audioUrl: "audio/succeed_t2_L_p3.mp3",
        fallbackSpeech: "1. Nick's brother is sleeping in the bedroom. 2. Lucy is wearing her pink skirt. 3. Sue is having fish and an orange. 4. Tom's sister has long hair and a pink hat. 5. The teacher is reading a story.",
        step1Clips: [
          { id: "ST2_L3_C1", start: 47.7, end: 72.4, scriptEn: "He's not in the dining room and not in the living room. Here he is! He's **in the bedroom**. He's **sleeping**.", optionsVi: ["Anh trai Nick đang ngủ trong phòng ngủ", "Anh trai Nick đang ở phòng ăn", "Anh trai Nick đang ở phòng khách"], answerVi: "Anh trai Nick đang ngủ trong phòng ngủ" },
          { id: "ST2_L3_C2", start: 76.7, end: 97.4, scriptEn: "Do you want your purple skirt? No. Green skirt? I can't find it. Here, wear your **pink skirt**. OK.", optionsVi: ["Lucy mặc chiếc váy màu tím (purple skirt)", "Lucy mặc chiếc váy màu xanh lá (green skirt)", "Lucy mặc chiếc váy màu hồng (pink skirt)"], answerVi: "Lucy mặc chiếc váy màu hồng (pink skirt)" },
          { id: "ST2_L3_C3", start: 101.7, end: 120.4, scriptEn: "Is it chicken? No, it's **fish**. Have you got an apple or an orange? An **orange**.", optionsVi: ["Bữa trưa của Sue là gà quay", "Bữa trưa của Sue là cá và một quả cam", "Bữa trưa của Sue là cá và một quả táo"], answerVi: "Bữa trưa của Sue là cá và một quả cam" },
          { id: "ST2_L3_C4", start: 124.7, end: 140.4, scriptEn: "Is your sister the girl with short hair? No, she has **long hair**. Is she wearing a **pink hat**? Yes.", optionsVi: ["Chị của Tom tóc dài và đội mũ hồng", "Chị của Tom tóc dài không đội mũ", "Chị của Tom tóc ngắn đội mũ hồng"], answerVi: "Chị của Tom tóc dài và đội mũ hồng" },
          { id: "ST2_L3_C5", start: 146.7, end: 169.4, scriptEn: "Is she writing on the board? No. Is she eating lunch? No, she's **reading the children a story**.", optionsVi: ["Cô giáo đang viết lên bảng", "Cô giáo đang đọc truyện cho học sinh", "Cô giáo đang ăn trưa"], answerVi: "Cô giáo đang đọc truyện cho học sinh" }
        ],
        questions: [
          { id: "ST2_L3_1", audioSegment: { start: 40.7, end: 72.4 }, prompt: "1. Where is **Nick's brother**?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t2_L_p3_q1_A.png" }, { letter: "B", src: "images/scenes/succeed_t2_L_p3_q1_B.png" }, { letter: "C", src: "images/scenes/succeed_t2_L_p3_q1_C.png" }], options: ["A", "B", "C"], answer: "C", script: "He's **in the bedroom**. He's **sleeping**." },
          { id: "ST2_L3_2", audioSegment: { start: 69.7, end: 97.4 }, prompt: "2. What is **Lucy** wearing?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t2_L_p3_q2_A.png" }, { letter: "B", src: "images/scenes/succeed_t2_L_p3_q2_B.png" }, { letter: "C", src: "images/scenes/succeed_t2_L_p3_q2_C.png" }], options: ["A", "B", "C"], answer: "A", script: "You can wear your **pink skirt**." },
          { id: "ST2_L3_3", audioSegment: { start: 94.7, end: 120.4 }, prompt: "3. Which is **Sue's lunch**?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t2_L_p3_q3_A.png" }, { letter: "B", src: "images/scenes/succeed_t2_L_p3_q3_B.png" }, { letter: "C", src: "images/scenes/succeed_t2_L_p3_q3_C.png" }], options: ["A", "B", "C"], answer: "B", script: "It's **fish** and an **orange**." },
          { id: "ST2_L3_4", audioSegment: { start: 117.7, end: 140.4 }, prompt: "4. Which is **Tom's sister**?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t2_L_p3_q4_A.png" }, { letter: "B", src: "images/scenes/succeed_t2_L_p3_q4_B.png" }, { letter: "C", src: "images/scenes/succeed_t2_L_p3_q4_C.png" }], options: ["A", "B", "C"], answer: "A", script: "She has **long hair** and a **pink hat**." },
          { id: "ST2_L3_5", audioSegment: { start: 139.7, end: 169.4 }, prompt: "5. What's the **teacher** doing?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t2_L_p3_q5_A.png" }, { letter: "B", src: "images/scenes/succeed_t2_L_p3_q5_B.png" }, { letter: "C", src: "images/scenes/succeed_t2_L_p3_q5_C.png" }], options: ["A", "B", "C"], answer: "B", script: "She's **reading the children a story**." }
        ]
      },
      {
        part: 4,
        title: "Part 4: Listen and colour the socks (Tô màu 5 chiếc tất)",
        instruction: "Bước 1: Nghe hiểu vị trí & màu sắc 5 chiếc tất từ MP3 gốc. Qua Bước 1 sẽ mở khóa tranh tô màu!",
        audioUrl: "audio/succeed_t2_L_p4.mp3",
        sceneKey: "succeed_t2_L_p4",
        idPrefix: "ST2_L4",
        fallbackSpeech: "1. Colour the sock on the camera green. 2. Colour the sock next to the toy hippo blue. 3. Colour the sock between the TV and the clock purple. 4. Colour the sock behind the chair red. 5. Colour the sock in the box yellow.",
        step1Clips: [
          { id: "ST2_L4_C1", start: 38.7, end: 57.4, scriptEn: "Can you find the **camera**? There's a sock on it. Colour the sock **on the camera** **green**.", optionsVi: ["Tô màu XANH LÁ (green) chiếc tất trên máy ảnh", "Tô màu XANH DƯƠNG (blue) chiếc tất trên máy ảnh", "Tô màu ĐỎ (red) chiếc tất trên ghế"], answerVi: "Tô màu XANH LÁ (green) chiếc tất trên máy ảnh" },
          { id: "ST2_L4_C2", start: 69.7, end: 88.4, scriptEn: "Can you see the sock **next to the toy hippo**? Colour that sock **blue**.", optionsVi: ["Tô màu VÀNG (yellow) chiếc tất cạnh hà mã đồ chơi", "Tô màu XANH DƯƠNG (blue) chiếc tất cạnh hà mã đồ chơi", "Tô màu TÍM (purple) chiếc tất cạnh tivi"], answerVi: "Tô màu XANH DƯƠNG (blue) chiếc tất cạnh hà mã đồ chơi" },
          { id: "ST2_L4_C3", start: 100.7, end: 119.4, scriptEn: "Now find the sock **between the TV and the clock**. Colour that sock **purple**.", optionsVi: ["Tô màu TÍM (purple) chiếc tất giữa tivi và đồng hồ", "Tô màu ĐỎ (red) chiếc tất giữa tivi và đồng hồ", "Tô màu XANH LÁ (green) chiếc tất trong hộp"], answerVi: "Tô màu TÍM (purple) chiếc tất giữa tivi và đồng hồ" },
          { id: "ST2_L4_C4", start: 131.7, end: 146.4, scriptEn: "Do you see the sock **behind the chair**? Colour it **red**.", optionsVi: ["Tô màu CAM (orange) chiếc tất sau ghế", "Tô màu VÀNG (yellow) chiếc tất sau ghế", "Tô màu ĐỎ (red) chiếc tất sau cái ghế"], answerVi: "Tô màu ĐỎ (red) chiếc tất sau cái ghế" },
          { id: "ST2_L4_C5", start: 158.7, end: 173.4, scriptEn: "Colour the sock **in the box** **yellow**.", optionsVi: ["Tô màu VÀNG (yellow) chiếc tất trong hộp", "Tô màu XANH LÁ (green) chiếc tất trong hộp", "Tô màu TÍM (purple) chiếc tất trong hộp"], answerVi: "Tô màu VÀNG (yellow) chiếc tất trong hộp" }
        ],
        questions: [
          { id: "ST2_L4_1", type: "svg_colour", audioSegment: { start: 38.7, end: 57.4 }, prompt: "Câu 1: Tô màu chiếc tất **số 1** trên tranh", script: "Colour the sock **on the camera** **green**.", answer: "green" },
          { id: "ST2_L4_2", type: "svg_colour", audioSegment: { start: 69.7, end: 88.4 }, prompt: "Câu 2: Tô màu chiếc tất **số 2** trên tranh", script: "Colour the sock **next to the toy hippo** **blue**.", answer: "blue" },
          { id: "ST2_L4_3", type: "svg_colour", audioSegment: { start: 100.7, end: 119.4 }, prompt: "Câu 3: Tô màu chiếc tất **số 3** trên tranh", script: "Colour the sock **between the TV and the clock** **purple**.", answer: "purple" },
          { id: "ST2_L4_4", type: "svg_colour", audioSegment: { start: 131.7, end: 146.4 }, prompt: "Câu 4: Tô màu chiếc tất **số 4** trên tranh", script: "Colour the sock **behind the chair** **red**.", answer: "red" },
          { id: "ST2_L4_5", type: "svg_colour", audioSegment: { start: 158.7, end: 173.4 }, prompt: "Câu 5: Tô màu chiếc tất **số 5** trên tranh", script: "Colour the sock **in the box** **yellow**.", answer: "yellow" }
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
          { id: "ST2_RW1_1", type: "tickcross", image: "images/scenes/succeed_t2_RW_p1_1.png", prompt: "1. This is a hand.", answer: "tick" },
          { id: "ST2_RW1_2", type: "tickcross", image: "images/scenes/succeed_t2_RW_p1_2.png", prompt: "2. These are cats.", answer: "tick" },
          { id: "ST2_RW1_3", type: "tickcross", image: "images/scenes/succeed_t2_RW_p1_3.png", prompt: "3. This is a window.", answer: "cross" },
          { id: "ST2_RW1_4", type: "tickcross", image: "images/scenes/succeed_t2_RW_p1_4.png", prompt: "4. This is a boat.", answer: "cross" },
          { id: "ST2_RW1_5", type: "tickcross", image: "images/scenes/succeed_t2_RW_p1_5.png", prompt: "5. These are lizards.", answer: "tick" }
        ]
      },
      {
        part: 2,
        title: "Part 2: Look and read. Write YES or NO (At the Beach)",
        instruction: "Bước 1: Hiểu nghĩa 5 câu nhận định trước (ẩn tranh). Đạt ≥80% sẽ mở khóa Bước 2 để nhìn tranh chọn YES / NO!",
        sceneImage: "images/scenes/succeed_t2_RW_p2.png",
        step1Title: "🔒 Bước 1 / 2: Hiểu đúng nghĩa từng câu nhận định (đạt ≥80% để mở khóa tranh bãi biển)",
        step2ButtonText: "🔓 Tiếp tục → Mở khóa Bước 2: Nhìn tranh chọn YES/NO",
        step1Prep: [
          { id: "T2_RW2_P1", promptEn: "There is one bird in the picture.", audioEn: "There is one bird in the picture.", optionsVi: ["Có một con chim trong bức tranh.", "Có hai con chim trên bầu trời.", "Có một con cá ở dưới biển."], answerVi: "Có một con chim trong bức tranh." },
          { id: "T2_RW2_P2", promptEn: "A girl is playing the guitar.", audioEn: "A girl is playing the guitar.", optionsVi: ["Một bạn trai đang chơi bóng.", "Một bạn gái đang chơi đàn ghi-ta.", "Người đàn ông đang đọc sách."], answerVi: "Một bạn gái đang chơi đàn ghi-ta." },
          { id: "T2_RW2_P3", promptEn: "There are two children in the sea.", audioEn: "There are two children in the sea.", optionsVi: ["Có ba bạn nhỏ trên bãi cát.", "Có hai bạn nhỏ đang ở dưới biển.", "Có một chiếc thuyền trên biển."], answerVi: "Có hai bạn nhỏ đang ở dưới biển." },
          { id: "T2_RW2_P4", promptEn: "The woman is wearing a green hat.", audioEn: "The woman is wearing a green hat.", optionsVi: ["Người phụ nữ đang đội một chiếc mũ màu xanh lá.", "Người phụ nữ đang cầm một chiếc ô màu đỏ.", "Người phụ nữ đang đeo kính râm."], answerVi: "Người phụ nữ đang đội một chiếc mũ màu xanh lá." },
          { id: "T2_RW2_P5", promptEn: "A girl is holding a shell.", audioEn: "A girl is holding a shell.", optionsVi: ["Một bạn gái đang xây lâu đài cát.", "Một bạn gái đang ăn kem.", "Một bạn gái đang cầm một chiếc vỏ sò."], answerVi: "Một bạn gái đang cầm một chiếc vỏ sò." }
        ],
        questions: [
          { id: "ST2_RW2_1", type: "yesno", prompt: "1. There is one bird in the picture.", answer: "yes" },
          { id: "ST2_RW2_2", type: "yesno", prompt: "2. A girl is playing the guitar.", answer: "no" },
          { id: "ST2_RW2_3", type: "yesno", prompt: "3. There are two children in the sea.", answer: "yes" },
          { id: "ST2_RW2_4", type: "yesno", prompt: "4. The woman is wearing a green hat.", answer: "no" },
          { id: "ST2_RW2_5", type: "yesno", prompt: "5. A girl is holding a shell.", answer: "no" }
        ]
      },
      {
        part: 3,
        title: "Part 3: Spelling – Sports (Look at the pictures and write the words)",
        instruction: "Nhìn tranh và các chữ cái xáo trộn, gõ đúng tên môn thể thao bằng tiếng Anh.",
        questions: [
          { id: "ST2_RW3_1", type: "input", image: "images/scenes/succeed_t2_RW_p3_1.png", prompt: "1. (n, i, s, t, e, n)", answer: "tennis" },
          { id: "ST2_RW3_2", type: "input", image: "images/scenes/succeed_t2_RW_p3_2.png", prompt: "2. (k, o, y, c, e, h)", answer: "hockey" },
          { id: "ST2_RW3_3", type: "input", image: "images/scenes/succeed_t2_RW_p3_3.png", prompt: "3. (b, o, l, f, a, l, t, o)", answer: "football" },
          { id: "ST2_RW3_4", type: "input", image: "images/scenes/succeed_t2_RW_p3_4.png", prompt: "4. (l, a, s, l, a, b, e, b)", answer: "baseball" },
          { id: "ST2_RW3_5", type: "input", image: "images/scenes/succeed_t2_RW_p3_5.png", prompt: "5. (s, n, i, f, i, h, g)", answer: "fishing" }
        ]
      },
      {
        part: 4,
        title: "Part 4: Read this. Choose a word from the box (The Chicken)",
        instruction: "Bước 1: Hoàn thành Phần 1A (kho từ) + Phần 1B (hiểu nghĩa từng câu đầy đủ). Đạt ≥80% sẽ mở khóa Bước 2 để gõ trực tiếp vào đoạn văn!",
        sceneImage: "images/scenes/succeed_t2_RW_p4.png",
        step1Title: "🔒 Bước 1 / 2: Phần 1A (Kho từ) + Phần 1B (Hiểu nghĩa từng câu đầy đủ) — Đạt ≥80% để mở khóa Bước 2",
        step2ButtonText: "🔓 Tiếp tục → Mở khóa Bước 2: Nhìn Kho từ & Gõ vào đoạn văn",
        step1Prep: [
          { id: "T2_RW4_A1", section: "1A", sectionTitle: "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ", promptEn: "bread", audioEn: "bread", optionsVi: ["bánh mì", "những cái cây", "đôi mắt"], answerVi: "bánh mì" },
          { id: "T2_RW4_A2", section: "1A", promptEn: "eggs", audioEn: "eggs", optionsVi: ["những chú chim", "những quả trứng", "đôi bàn tay"], answerVi: "những quả trứng" },
          { id: "T2_RW4_A3", section: "1A", promptEn: "legs", audioEn: "legs", optionsVi: ["đôi chân", "khu vườn", "bánh mì"], answerVi: "đôi chân" },
          { id: "T2_RW4_A4", section: "1A", promptEn: "hands", audioEn: "hands", optionsVi: ["đôi mắt", "đôi bàn tay", "những quả trứng"], answerVi: "đôi bàn tay" },
          { id: "T2_RW4_A5", section: "1A", promptEn: "trees", audioEn: "trees", optionsVi: ["những cái cây", "những chú chim", "đôi chân"], answerVi: "những cái cây" },
          { id: "T2_RW4_B1", section: "1B", sectionTitle: "Phần 1B – Hiểu nghĩa từng câu đầy đủ (vẫn để trống phần cần điền)", promptEn: "Chickens **like eating ___**.", audioEn: "Chickens like eating.", optionsVi: ["Những con gà thích ăn ...", "Những con gà thích bơi dưới nước.", "Những con gà sống trong lớp học."], answerVi: "Những con gà thích ăn ..." },
          { id: "T2_RW4_B2", section: "1B", promptEn: "They **give people ___** and some people **eat these for breakfast**.", audioEn: "They give people food and some people eat these for breakfast.", optionsVi: ["Chúng cho con người ... và một số người ăn món này vào bữa sáng.", "Chúng uống sữa vào buổi tối.", "Chúng chơi bóng vào buổi sáng."], answerVi: "Chúng cho con người ... và một số người ăn món này vào bữa sáng." },
          { id: "T2_RW4_B3", section: "1B", promptEn: "Their body is white, or brown, or black and **their ___ are orange**.", audioEn: "Their body is white, or brown, or black and their part is orange.", optionsVi: ["Cơ thể chúng màu trắng, nâu hoặc đen và ... của chúng màu cam.", "Cơ thể chúng rất to và màu xanh dương.", "Ngôi nhà của chúng có màu đỏ."], answerVi: "Cơ thể chúng màu trắng, nâu hoặc đen và ... của chúng màu cam." },
          { id: "T2_RW4_B4", section: "1B", promptEn: "Sometimes, **children give food to chickens with their ___**.", audioEn: "Sometimes, children give food to chickens.", optionsVi: ["Đôi khi, trẻ em cho gà ăn bằng ... của mình.", "Đôi khi, trẻ em đi xe đạp trong vườn.", "Trẻ em không thích cho gà ăn."], answerVi: "Đôi khi, trẻ em cho gà ăn bằng ... của mình." },
          { id: "T2_RW4_B5", section: "1B", promptEn: "Chickens **like walking between the ___**.", audioEn: "Chickens like walking between them.", optionsVi: ["Gà thích bay trên bầu trời.", "Gà thích đi dạo ở giữa những ...", "Gà thích ngủ trên ghế sofa."], answerVi: "Gà thích đi dạo ở giữa những ..." }
        ],
        wordBank: [
          { word: "garden", image: "images/vocab/wb_t2_garden.png", isExample: true },
          { word: "trees", image: "images/vocab/wb_t2_trees.png" },
          { word: "eyes", image: "images/vocab/wb_t2_eyes.png" },
          { word: "bread", image: "images/vocab/wb_t2_bread.png" },
          { word: "birds", image: "images/vocab/wb_t2_birds.png" },
          { word: "eggs", image: "images/vocab/wb_t2_eggs.png" },
          { word: "hands", image: "images/vocab/wb_t2_hands.png" },
          { word: "legs", image: "images/vocab/wb_t2_legs.png" }
        ],
        passage: "Chickens are small animals. Some people have chickens in their <b>garden</b>. Chickens like eating <b>(1) _____</b>. They give people <b>(2) _____</b> and some people eat these for breakfast. Their body is white, or brown, or black and their <b>(3) _____</b> are orange. Sometimes, children give food to chickens with their <b>(4) _____</b>. Chickens like walking between the <b>(5) _____</b>.",
        questions: [
          { id: "ST2_RW4_1", type: "input", isWordBankInput: true, prompt: "Chỗ trống (1)", answer: "bread" },
          { id: "ST2_RW4_2", type: "input", isWordBankInput: true, prompt: "Chỗ trống (2)", answer: "eggs" },
          { id: "ST2_RW4_3", type: "input", isWordBankInput: true, prompt: "Chỗ trống (3)", answer: "legs" },
          { id: "ST2_RW4_4", type: "input", isWordBankInput: true, prompt: "Chỗ trống (4)", answer: "hands" },
          { id: "ST2_RW4_5", type: "input", isWordBankInput: true, prompt: "Chỗ trống (5)", answer: "trees" }
        ]
      },
      {
        part: 5,
        title: "Part 5: Story Pictures – At the Zoo (Write ONE-word answers)",
        instruction: "Bước 1: Hiểu nghĩa 5 câu hỏi tiếng Anh trước. Đạt ≥80% sẽ mở khóa 3 tranh câu chuyện để trả lời 1 từ!",
        storyImages: [
          { src: "images/scenes/succeed_t2_RW_p5_1.png", label: "Picture 1 (Tranh 1)" },
          { src: "images/scenes/succeed_t2_RW_p5_2.png", label: "Picture 2 (Tranh 2)" },
          { src: "images/scenes/succeed_t2_RW_p5_3.png", label: "Picture 3 (Tranh 3)" }
        ],
        step1Title: "🔒 Bước 1 / 2: Hiểu đúng nghĩa của từng câu hỏi (đạt ≥80% để mở khóa 3 tranh câu chuyện)",
        step1Prep: [
          { id: "T2_RW5_P1", promptEn: "How many elephants are there?", optionsVi: ["Có bao nhiêu con voi?", "Những con voi màu gì?", "Con voi đang ăn gì?"], answerVi: "Có bao nhiêu con voi?" },
          { id: "T2_RW5_P2", promptEn: "Where is the monkey?", optionsVi: ["Con khỉ màu gì?", "Con khỉ đang ở đâu?", "Có mấy con khỉ?"], answerVi: "Con khỉ đang ở đâu?" },
          { id: "T2_RW5_P3", promptEn: "What colour is the girl's jacket?", optionsVi: ["Áo khoác của bạn gái màu gì?", "Bạn gái đang cầm gì?", "Bạn gái tóc màu gì?"], answerVi: "Áo khoác của bạn gái màu gì?" },
          { id: "T2_RW5_P4", promptEn: "What's the girl holding?", optionsVi: ["Bạn gái đang ngồi ở đâu?", "Bạn gái đang cầm cái gì?", "Bạn gái đội mũ màu gì?"], answerVi: "Bạn gái đang cầm cái gì?" },
          { id: "T2_RW5_P5", promptEn: "What's this girl doing?", optionsVi: ["Bạn gái này tên là gì?", "Bạn gái này mấy tuổi?", "Bạn gái này đang làm gì?"], answerVi: "Bạn gái này đang làm gì?" }
        ],
        questions: [
          { id: "ST2_RW5_1", type: "input", prompt: "1. How many elephants are there? (Picture 1) → _____", answer: "4", altAnswers: ["four"] },
          { id: "ST2_RW5_2", type: "input", prompt: "2. Where is the monkey? (Picture 2) → on the _____", answer: "tree" },
          { id: "ST2_RW5_3", type: "input", prompt: "3. What colour is the girl's jacket? (Picture 2) → _____", answer: "red" },
          { id: "ST2_RW5_4", type: "input", prompt: "4. What's the girl holding? (Picture 3) → a _____", answer: "camera" },
          { id: "ST2_RW5_5", type: "input", prompt: "5. What's this girl doing? (Picture 3) → taking a _____", answer: "photo", altAnswers: ["picture"] }
        ]
      }
    ]
  },

  speaking: {
    interactive: {
      sceneImage: "images/scenes/succeed_t2_S_scene.png",
      hotspots: {
        bookcase: { x: 5, y: 58, r: 12, rh: 54, label: "bookcase" },
        door:     { x: 91, y: 46, r: 14, rh: 62, label: "door" },
        board:    { x: 51, y: 34, r: 34, rh: 32, label: "board" },
        flowers:  { x: 16, y: 44, r: 10, rh: 22, label: "flowers" },
        teacher:  { x: 40, y: 50, r: 14, rh: 48, label: "teacher" },
        boy:      { x: 61, y: 73, r: 14, rh: 36, label: "boy" }
      },
      pointHotspotKeys: ["bookcase", "door", "board", "flowers", "teacher", "boy"],
      dropZones: {
        next_to_doll:      { x: 30, y: 84 },
        in_front_of_girl:  { x: 78, y: 73 },
        between_frog_duck: { x: 74, y: 53 }
      },
      part1Cards: [
        { id: "pen",      label: "pen",      image: "images/scenes/obj_t2_pen.png" },
        { id: "book",     label: "book",     image: "images/scenes/obj_t2_book.png" },
        { id: "icecream", label: "ice cream",image: "images/scenes/obj_t2_icecream.png" },
        { id: "computer", label: "computer", image: "images/scenes/obj_t2_computer.png" },
        { id: "radio",    label: "radio",    image: "images/scenes/obj_t2_radio.png" },
        { id: "photo",    label: "photo",    image: "images/scenes/obj_t2_photo.png" },
        { id: "shirt",    label: "shirt",    image: "images/scenes/obj_t2_shirt.png" },
        { id: "rubber",   label: "rubber",   image: "images/scenes/obj_t2_rubber.png" }
      ],
      steps: [
        { id: "SP_INTRO", partLabel: "Mở đầu (Intro)", mode: "speak", examinerEn: "Hello. My name's Ms Smith. What's your name?", questionVi: "Xin chào. Tên cô là Ms Smith. Tên con là gì?", backupEn: "What's your name?", evalType: "open", topic: "name", sampleAnswer: "Hello! My name's Minh Anh." },
        { id: "SP_P1_INTRO", partLabel: "Part 1: Classroom Scene (Giới thiệu)", mode: "scene_intro", highlightKey: "bookcase", examinerEn: "Look at this. This is a classroom. It's a big classroom. Here's a bookcase.", hintVi: "Quan sát lớp học và chiếc tủ sách (bookcase) được khoanh sáng rồi bấm Tiếp tục." },
        { id: "SP_P1_DOOR", partLabel: "Part 1: Chạm đồ vật trên tranh (1/2)", mode: "point_scene", targetKey: "door", examinerEn: "Where's the door?", questionVi: "Cánh cửa ở đâu?", backupEn: "Is this the door?", hintVi: "Chạm trực tiếp vào cánh cửa (door) bên phải lớp học." },
        { id: "SP_P1_BOARD", partLabel: "Part 1: Chạm đồ vật trên tranh (2/2)", mode: "point_scene", targetKey: "board", examinerEn: "Where's the board?", questionVi: "Cái bảng ở đâu?", backupEn: "Is this the board?", hintVi: "Chạm trực tiếp vào chiếc bảng đen (board) trên tường." },
        { id: "SP_P1_PEN", partLabel: "Part 1: Thẻ đồ vật 1/3 – Pen", mode: "pick_and_place", cardId: "pen", dropZoneKey: "next_to_doll", pickExaminerEn: "Now look at these. Which is the pen?", pickHintVi: "Tìm và chạm đúng thẻ cây bút mực (pen) trong 8 thẻ.", placeExaminerEn: "I'm putting the pen on the teacher's desk. Now you put the pen next to the doll.", placeBackupEn: "Where's the doll? Next to the doll.", placeHintVi: "Kéo thả thẻ cây bút mực đặt cạnh con búp bê (next to the doll)." },
        { id: "SP_P1_BOOK", partLabel: "Part 1: Thẻ đồ vật 2/3 – Book", mode: "pick_and_place", cardId: "book", dropZoneKey: "in_front_of_girl", pickExaminerEn: "Which is the book?", pickHintVi: "Tìm và chạm đúng thẻ quyển sách (book) trong 8 thẻ.", placeExaminerEn: "Put the book in front of the girl with the brown hair.", placeBackupEn: "Where's the girl with brown hair? In front of the girl with brown hair.", placeHintVi: "Kéo thả thẻ quyển sách đặt phía trước bạn gái tóc nâu (bàn bên phải)." },
        { id: "SP_P1_ICECREAM", partLabel: "Part 1: Thẻ đồ vật 3/3 – Ice cream", mode: "pick_and_place", cardId: "icecream", dropZoneKey: "between_frog_duck", pickExaminerEn: "Which is the ice cream?", pickHintVi: "Tìm và chạm đúng thẻ cây kem (ice cream) trong 8 thẻ.", placeExaminerEn: "Put the ice cream between the frog and the duck.", placeBackupEn: "Where are the frog and the duck? Between the frog and the duck.", placeHintVi: "Kéo thả thẻ cây kem đặt ở giữa con ếch và con vịt." },
        { id: "SP_P2_FLOWERS_1", partLabel: "Part 2: Chi tiết tranh (Flowers – Câu 1/3)", mode: "scene_speak", highlightKey: "flowers", examinerEn: "Now, what are these?", questionVi: "Đây là những cái gì?", backupEn: "Are these flowers?", evalType: "fixed", keywords: ["flower", "flowers"], sampleAnswer: "They're flowers." },
        { id: "SP_P2_FLOWERS_2", partLabel: "Part 2: Chi tiết tranh (Flowers – Câu 2/3)", mode: "scene_speak", highlightKey: "flowers", examinerEn: "What colour are they?", questionVi: "Chúng có màu gì?", backupEn: "Are they red?", evalType: "fixed", keywords: ["red", "orange"], sampleAnswer: "They're red." },
        { id: "SP_P2_FLOWERS_3", partLabel: "Part 2: Chi tiết tranh (Flowers – Câu 3/3)", mode: "scene_speak", highlightKey: "flowers", examinerEn: "How many flowers are there?", questionVi: "Có bao nhiêu bông hoa?", backupEn: "Are there five? Six?", evalType: "fixed", keywords: ["five", "5"], sampleAnswer: "Five. / There are five flowers." },
        { id: "SP_P2_TEACHER", partLabel: "Part 2: Chi tiết tranh (Teacher)", mode: "scene_speak", highlightKey: "teacher", examinerEn: "What's the teacher doing?", questionVi: "Cô giáo đang làm gì?", backupEn: "Is she holding a ruler?", evalType: "fixed", keywords: ["ruler", "hold", "holding", "standing", "stand", "teach", "teaching"], sampleAnswer: "She's holding a ruler." },
        { id: "SP_P2_BOY", partLabel: "Part 2: Chi tiết tranh (Boy)", mode: "scene_speak", highlightKey: "boy", examinerEn: "Tell me about this boy.", questionVi: "Hãy kể cho cô nghe về bạn trai ngồi giữa lớp.", backupEn: "Where's the boy sitting? What's he wearing?", evalType: "describe", keywords: ["chair", "sit", "sitting", "blue", "t-shirt", "tshirt", "shirt", "green", "brown", "orange", "hair", "desk", "boy", "he", "his", "he is", "he's", "wearing", "classroom", "table", "front", "middle", "center", "back", "class", "child", "kid", "student", "looking", "board", "teacher"], sampleAnswer: "He's sitting on a chair. He's wearing a blue T-shirt." },
        { id: "SP_P3_COMP_1", partLabel: "Part 3.1: Object Card – Computer (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t2_computer.png", examinerEn: "What's this?", questionVi: "Đây là cái gì?", backupEn: "Is it a computer?", evalType: "fixed", keywords: ["computer", "pc", "laptop"], sampleAnswer: "It's a computer." },
        { id: "SP_P3_COMP_2", partLabel: "Part 3.1: Object Card – Computer (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t2_computer.png", examinerEn: "Do you have a computer?", questionVi: "Con có máy tính không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do." },
        { id: "SP_P3_COMP_3", partLabel: "Part 3.1: Object Card – Computer (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t2_computer.png", examinerEn: "Is this computer new or old?", questionVi: "Chiếc máy tính này mới hay cũ?", backupEn: "Is this computer old?", evalType: "open", topic: "yesno", keywords: ["new", "old"], sampleAnswer: "It's new. / It's old." },
        { id: "SP_P3_RADIO_1", partLabel: "Part 3.2: Object Card – Radio (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t2_radio.png", examinerEn: "What's this?", questionVi: "Đây là cái gì?", backupEn: "Is it a radio?", evalType: "fixed", keywords: ["radio"], sampleAnswer: "It's a radio." },
        { id: "SP_P3_RADIO_2", partLabel: "Part 3.2: Object Card – Radio (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t2_radio.png", examinerEn: "Do you have a radio?", questionVi: "Nhà con có đài radio không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "No, I don't." },
        { id: "SP_P3_RADIO_3", partLabel: "Part 3.2: Object Card – Radio (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t2_radio.png", examinerEn: "What colour is this radio?", questionVi: "Chiếc đài radio này màu gì?", backupEn: "Is this radio blue?", evalType: "fixed", keywords: ["blue", "grey", "gray", "red"], sampleAnswer: "It's blue." },
        { id: "SP_P3_PHOTO_1", partLabel: "Part 3.3: Object Card – Photo (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t2_photo.png", examinerEn: "What's this?", questionVi: "Đây là cái gì?", backupEn: "Is this a photo or picture?", evalType: "fixed", keywords: ["photo", "picture", "family"], sampleAnswer: "It's a photo." },
        { id: "SP_P3_PHOTO_2", partLabel: "Part 3.3: Object Card – Photo (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t2_photo.png", examinerEn: "Do you take photos?", questionVi: "Con có hay chụp ảnh không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do." },
        { id: "SP_P3_PHOTO_3", partLabel: "Part 3.3: Object Card – Photo (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t2_photo.png", examinerEn: "What's your favourite hobby?", questionVi: "Sở thích yêu thích nhất của con là gì?", backupEn: "Is it football or tennis?", evalType: "open", topic: "sport", sampleAnswer: "My favourite hobby is drawing / playing football." },
        { id: "SP_P3_SHIRT_1", partLabel: "Part 3.4: Object Card – Shirt (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t2_shirt.png", examinerEn: "What's this?", questionVi: "Đây là cái gì?", backupEn: "Is this a shirt?", evalType: "fixed", keywords: ["shirt", "t-shirt"], sampleAnswer: "It's a shirt." },
        { id: "SP_P3_SHIRT_2", partLabel: "Part 3.4: Object Card – Shirt (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t2_shirt.png", examinerEn: "Do you wear a shirt?", questionVi: "Con có mặc áo sơ mi không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do." },
        { id: "SP_P3_SHIRT_3", partLabel: "Part 3.4: Object Card – Shirt (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t2_shirt.png", examinerEn: "What colour is your shirt?", questionVi: "Chiếc áo của con màu gì?", backupEn: "Is it blue or white?", evalType: "fixed", keywords: ["blue", "white", "red", "yellow", "green", "pink", "purple", "black", "orange", "grey", "brown"], sampleAnswer: "It's blue / white." },
        { id: "SP_P4_1", partLabel: "Part 4: Câu hỏi cá nhân (Câu 1/3)", mode: "speak", examinerEn: "Now, how old are you?", questionVi: "Con bao nhiêu tuổi?", backupEn: "Are you eight or nine?", evalType: "open", topic: "name", sampleAnswer: "I'm eight / nine years old." },
        { id: "SP_P4_2", partLabel: "Part 4: Câu hỏi cá nhân (Câu 2/3)", mode: "speak", examinerEn: "How many children are there in your class?", questionVi: "Trong lớp học của con có bao nhiêu bạn?", backupEn: "Are there twenty children in your class?", evalType: "open", topic: "name", sampleAnswer: "There are thirty children in my class." },
        { id: "SP_P4_3", partLabel: "Part 4: Câu hỏi cá nhân (Câu 3/3)", mode: "speak", examinerEn: "What's your favourite lesson?", questionVi: "Môn học yêu thích nhất của con là gì?", backupEn: "Do you like English?", evalType: "open", topic: "name", sampleAnswer: "My favourite lesson is English." },
        { id: "SP_CLOSING", partLabel: "Kết thúc Speaking", mode: "closing", examinerEn: "OK. Thank you. Goodbye.", sampleAnswer: "Thank you. Goodbye!" }
      ]
    },
    parts: []
  }
};

window.SUCCEED_TEST_3 = {
  id: "SUCCEED_T3",
  series: "Succeed in Starters (8 Practice Tests)",
  seriesKey: "succeed",
  name: "Succeed in Starters – Test 3 (Full MP3 + 2D chuẩn gốc)",
  subtitle: "Garden Pool Party • My Grandmother • Bedroom Speaking (100% đúng sách & MP3 gốc)",
  badge: "⭐ Chuẩn MP3 gốc",

  listening: {
    parts: [
      {
        part: 1,
        title: "Part 1: Listen and draw lines (Garden Pool Party)",
        instruction: "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để nối tên 5 thành viên trong gia đình!",
        audioUrl: "audio/succeed_t3_L_p1.mp3",
        sceneKey: "succeed_t3_L_p1",
        idPrefix: "ST3_L1",
        fallbackSpeech: "1. Nick is the boy in the water holding a toy boat. 2. Anna is the woman next to grandpa holding a glass. 3. May is the girl playing the guitar. 4. Grace is grandma in front of the door with the baby. 5. Eva has a flower in her hair and on her skirt.",
        step1Clips: [
          { id: "ST3_L1_C1", start: 77.0, end: 100.0, scriptEn: "Who's that? The boy **in the water**. His name's **Nick**. He's **holding a boat**.", optionsVi: ["Nick là cậu bé dưới bể bơi đang cầm thuyền đồ chơi", "Nick là cậu bé đang nướng đồ ăn", "Nick là ông ngoại đeo kính đỏ"], answerVi: "Nick là cậu bé dưới bể bơi đang cầm thuyền đồ chơi" },
          { id: "ST3_L1_C2", start: 100.0, end: 125.0, scriptEn: "Who's the woman **next to your grandpa**? She's **holding a glass**. That's my mum, **Anna**.", optionsVi: ["Anna là bà ngoại đứng trước cửa", "Anna là mẹ đứng cạnh ông ngoại và cầm ly nước", "Anna là em gái đang chơi đàn ghi-ta"], answerVi: "Anna là mẹ đứng cạnh ông ngoại và cầm ly nước" },
          { id: "ST3_L1_C3", start: 125.0, end: 144.0, scriptEn: "Who's that girl? She's **playing the guitar**. That's **May**, my young sister.", optionsVi: ["May là bạn gái có bông hoa trên tóc", "May là em gái đang chơi đàn ghi-ta", "May là mẹ đang uống nước ép"], answerVi: "May là em gái đang chơi đàn ghi-ta" },
          { id: "ST3_L1_C4", start: 144.0, end: 162.0, scriptEn: "Who's the woman **in front of the door**? That's my grandma. Her name's **Grace**. There's a **baby** next to her.", optionsVi: ["Grace là bà ngoại đứng trước cửa cạnh xe đẩy em bé", "Grace là mẹ đứng cạnh ông ngoại", "Grace là cô em họ cài hoa trên tóc"], answerVi: "Grace là bà ngoại đứng trước cửa cạnh xe đẩy em bé" },
          { id: "ST3_L1_C5", start: 162.0, end: 184.0, scriptEn: "What's that girl's name? She's got a **flower in her hair** and a **flower on her skirt**. That's **Eva**.", optionsVi: ["Eva là bạn gái đang chơi đàn ghi-ta", "Eva là bạn gái cài hoa trên tóc và có hoa trên váy", "Eva là bạn gái đang bơi"], answerVi: "Eva là bạn gái cài hoa trên tóc và có hoa trên váy" }
        ],
        questions: [
          { id: "ST3_L1_1", type: "svg_match", audioSegment: { start: 77.0, end: 100.0 }, prompt: "Câu 1: Nối tên cho điểm số 1 trên tranh", script: "His name's **Nick**. He's **in the water** holding a **boat**.", answer: "Nick" },
          { id: "ST3_L1_2", type: "svg_match", audioSegment: { start: 100.0, end: 125.0 }, prompt: "Câu 2: Nối tên cho điểm số 2 trên tranh", script: "That's **Anna**, holding a **glass**.", answer: "Anna" },
          { id: "ST3_L1_3", type: "svg_match", audioSegment: { start: 125.0, end: 144.0 }, prompt: "Câu 3: Nối tên cho điểm số 3 trên tranh", script: "That's **May**, playing the **guitar**.", answer: "May" },
          { id: "ST3_L1_4", type: "svg_match", audioSegment: { start: 144.0, end: 162.0 }, prompt: "Câu 4: Nối tên cho điểm số 4 trên tranh", script: "Her name's **Grace**, in front of the **door**.", answer: "Grace" },
          { id: "ST3_L1_5", type: "svg_match", audioSegment: { start: 162.0, end: 184.0 }, prompt: "Câu 5: Nối tên cho điểm số 5 trên tranh", script: "That's **Eva** with a **flower** in her hair.", answer: "Eva" }
        ]
      },
      {
        part: 2,
        title: "Part 2: Listen and write a name or a number (Sam & May)",
        instruction: "Bước 1: Nghe hiểu từng câu thoại về Sam, May và những chú dê. Qua Bước 1 sẽ mở khóa ô điền Tên / Số!",
        audioUrl: "audio/succeed_t3_L_p2.mp3",
        fallbackSpeech: "1. Plane Street, P-L-A-N-E. 2. Six trains. 3. Three goats. 4. Smiles, S-M-I-L-E-S. 5. Five years old.",
        step1Clips: [
          { id: "ST3_L2_C1", start: 44.0, end: 63.0, isNameSpelling: true, spellWord: "Plane", scriptEn: "Where does May live? In a house in **Plane** Street. **P-L-A-N-E**.", optionsVi: ["May sống ở đường Plane (P-L-A-N-E)", "May sống ở đường Flower (F-L-O-W-E-R)", "May sống ở đường Train (T-R-A-I-N)"], answerVi: "May sống ở đường Plane (P-L-A-N-E)" },
          { id: "ST3_L2_C2", start: 72.0, end: 82.0, scriptEn: "Are these your toy trains? Yes, I have **six** trains.", optionsVi: ["Sam có 3 tàu hỏa đồ chơi (three)", "Sam có 6 tàu hỏa đồ chơi (six)", "Sam có 11 tàu hỏa đồ chơi (eleven)"], answerVi: "Sam có 6 tàu hỏa đồ chơi (six)" },
          { id: "ST3_L2_C3", start: 91.0, end: 104.0, scriptEn: "These are my goats. How many have you got? We've got **three** goats.", optionsVi: ["Nhà bạn có 3 con dê (three)", "Nhà bạn có 5 con dê (five)", "Nhà bạn có 6 con dê (six)"], answerVi: "Nhà bạn có 3 con dê (three)" },
          { id: "ST3_L2_C4", start: 113.0, end: 130.0, isNameSpelling: true, spellWord: "Smiles", scriptEn: "Is this your favourite goat? Yes, her name is **Smiles**. **S-M-I-L-E-S**.", optionsVi: ["Chú dê yêu thích tên là May (M-A-Y)", "Chú dê yêu thích tên là Sam (S-A-M)", "Chú dê yêu thích tên là Smiles (S-M-I-L-E-S)"], answerVi: "Chú dê yêu thích tên là Smiles (S-M-I-L-E-S)" },
          { id: "ST3_L2_C5", start: 140.0, end: 148.0, scriptEn: "And how old is Smiles? She's **five**.", optionsVi: ["Smiles 3 tuổi (three)", "Smiles 5 tuổi (five)", "Smiles 11 tuổi (eleven)"], answerVi: "Smiles 5 tuổi (five)" }
        ],
        questions: [
          { id: "ST3_L2_1", type: "input", isNameSpelling: true, spellWord: "Plane", audioSegment: { start: 44.0, end: 63.0 }, prompt: "1. What is the name of May's street? → _____ Street", script: "In a house in **Plane** Street (**P-L-A-N-E**).", answer: "Plane", altAnswers: ["plane"] },
          { id: "ST3_L2_2", type: "input", audioSegment: { start: 72.0, end: 82.0 }, prompt: "2. How many **toy trains** has Sam got?", script: "I have **six** trains.", answer: "6", altAnswers: ["six"] },
          { id: "ST3_L2_3", type: "input", audioSegment: { start: 91.0, end: 104.0 }, prompt: "3. How many **goats** have they got?", script: "We've got **three** goats.", answer: "3", altAnswers: ["three"] },
          { id: "ST3_L2_4", type: "input", isNameSpelling: true, spellWord: "Smiles", audioSegment: { start: 113.0, end: 130.0 }, prompt: "4. What is the **favourite goat's** name?", script: "Her name is **Smiles** (**S-M-I-L-E-S**).", answer: "Smiles", altAnswers: ["smiles"] },
          { id: "ST3_L2_5", type: "input", audioSegment: { start: 140.0, end: 148.0 }, prompt: "5. How old is **Smiles**?", script: "She's **five**.", answer: "5", altAnswers: ["five"] }
        ]
      },
      {
        part: 3,
        title: "Part 3: Listen and tick (✓) A, B or C",
        instruction: "Bước 1: Nghe hiểu 5 đoạn hội thoại MP3 gốc. Qua Bước 1 sẽ mở khóa 3 thẻ hình A, B, C để bấm chọn trực tiếp!",
        audioUrl: "audio/succeed_t3_L_p3.mp3",
        fallbackSpeech: "1. There is a frog in the garden. 2. The baby is having potatoes. 3. Pat is phoning her grandmother. 4. There is fruit in the box. 5. Nick's drawing is on the floor under the table.",
        step1Clips: [
          { id: "ST3_L3_C1", start: 51.0, end: 67.0, scriptEn: "Is it a lizard? No. Is it a duck? No, it's a **frog**.", optionsVi: ["Có một con vịt (duck) trong vườn", "Có một con ếch (frog) trong vườn", "Có một con thằn lằn (lizard) trong vườn"], answerVi: "Có một con ếch (frog) trong vườn" },
          { id: "ST3_L3_C2", start: 74.0, end: 91.0, scriptEn: "She can't eat bread and she can't eat grapes. She's having **potatoes**.", optionsVi: ["Em bé ăn khoai tây (potatoes)", "Em bé ăn bánh mì (bread)", "Em bé ăn nho (grapes)"], answerVi: "Em bé ăn khoai tây (potatoes)" },
          { id: "ST3_L3_C3", start: 98.0, end: 113.0, scriptEn: "Who are you phoning, Pat? Is it your sister? No. Your father? No, it's my **grandmother**.", optionsVi: ["Pat đang gọi điện cho bà ngoại (grandmother)", "Pat đang gọi điện cho chị gái (sister)", "Pat đang gọi điện cho bố (dad)"], answerVi: "Pat đang gọi điện cho bà ngoại (grandmother)" },
          { id: "ST3_L3_C4", start: 120.0, end: 133.0, scriptEn: "Is that a box of photos? No. Flowers? No, there's **fruit** in the box.", optionsVi: ["Trong hộp có ảnh chụp (photos)", "Trong hộp có hoa tươi (flowers)", "Trong hộp có trái cây (fruit)"], answerVi: "Trong hộp có trái cây (fruit)" },
          { id: "ST3_L3_C5", start: 143.0, end: 160.0, scriptEn: "It isn't on my desk. Is it on your chair? No. I see it! It's **on the floor under the table**.", optionsVi: ["Bức vẽ ở trên bàn học (on the desk)", "Bức vẽ ở trên ghế (on the chair)", "Bức vẽ ở trên sàn dưới gầm bàn (under the table)"], answerVi: "Bức vẽ ở trên sàn dưới gầm bàn (under the table)" }
        ],
        questions: [
          { id: "ST3_L3_1", audioSegment: { start: 43.0, end: 67.0 }, prompt: "1. What animal is in the **garden**?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t3_L_p3_q1_A.png" }, { letter: "B", src: "images/scenes/succeed_t3_L_p3_q1_B.png" }, { letter: "C", src: "images/scenes/succeed_t3_L_p3_q1_C.png" }], options: ["A", "B", "C"], answer: "B", script: "No, it's a **frog**." },
          { id: "ST3_L3_2", audioSegment: { start: 67.0, end: 91.0 }, prompt: "2. Which is the **baby's breakfast**?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t3_L_p3_q2_A.png" }, { letter: "B", src: "images/scenes/succeed_t3_L_p3_q2_B.png" }, { letter: "C", src: "images/scenes/succeed_t3_L_p3_q2_C.png" }], options: ["A", "B", "C"], answer: "A", script: "She's having **potatoes**." },
          { id: "ST3_L3_3", audioSegment: { start: 91.0, end: 113.0 }, prompt: "3. Who is **Pat** phoning?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t3_L_p3_q3_A.png" }, { letter: "B", src: "images/scenes/succeed_t3_L_p3_q3_B.png" }, { letter: "C", src: "images/scenes/succeed_t3_L_p3_q3_C.png" }], options: ["A", "B", "C"], answer: "A", script: "It's my **grandmother**." },
          { id: "ST3_L3_4", audioSegment: { start: 113.0, end: 133.0 }, prompt: "4. What's **in the box**?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t3_L_p3_q4_A.png" }, { letter: "B", src: "images/scenes/succeed_t3_L_p3_q4_B.png" }, { letter: "C", src: "images/scenes/succeed_t3_L_p3_q4_C.png" }], options: ["A", "B", "C"], answer: "C", script: "There's **fruit** in the box." },
          { id: "ST3_L3_5", audioSegment: { start: 133.0, end: 160.0 }, prompt: "5. Where is **Nick's drawing**?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t3_L_p3_q5_A.png" }, { letter: "B", src: "images/scenes/succeed_t3_L_p3_q5_B.png" }, { letter: "C", src: "images/scenes/succeed_t3_L_p3_q5_C.png" }], options: ["A", "B", "C"], answer: "C", script: "It's on the floor **under the table**." }
        ]
      },
      {
        part: 4,
        title: "Part 4: Listen and colour the clocks (Tô màu 5 chiếc đồng hồ)",
        instruction: "Bước 1: Nghe hiểu vị trí & màu sắc 5 chiếc đồng hồ từ MP3 gốc. Qua Bước 1 sẽ mở khóa tranh tô màu!",
        audioUrl: "audio/succeed_t3_L_p4.mp3",
        sceneKey: "succeed_t3_L_p4",
        idPrefix: "ST3_L4",
        fallbackSpeech: "1. Colour the clock on the tree brown. 2. Colour the clock next to the dog yellow. 3. Colour the clock behind the crocodile pink. 4. Colour the clock between the watermelons and the carrots grey. 5. Colour the clock next to the drawing blue.",
        step1Clips: [
          { id: "ST3_L4_C1", start: 40.0, end: 55.0, scriptEn: "Now find the clock **on the tree**. Colour the clock on the tree **brown**.", optionsVi: ["Tô màu NÂU (brown) đồng hồ trên cái cây", "Tô màu XANH LÁ (green) đồng hồ trên cái cây", "Tô màu HỒNG (pink) đồng hồ sau cá sấu"], answerVi: "Tô màu NÂU (brown) đồng hồ trên cái cây" },
          { id: "ST3_L4_C2", start: 69.0, end: 83.0, scriptEn: "Can you see the clock **next to the dog**? Please colour it **yellow**.", optionsVi: ["Tô màu XÁM (grey) đồng hồ cạnh chú chó", "Tô màu VÀNG (yellow) đồng hồ cạnh chú chó", "Tô màu XANH DƯƠNG (blue) đồng hồ cạnh bức vẽ"], answerVi: "Tô màu VÀNG (yellow) đồng hồ cạnh chú chó" },
          { id: "ST3_L4_C3", start: 98.0, end: 116.0, scriptEn: "Do you see the clock **behind the crocodile**? Colour it **pink**.", optionsVi: ["Tô màu HỒNG (pink) đồng hồ phía sau con cá sấu", "Tô màu NÂU (brown) đồng hồ phía sau con cá sấu", "Tô màu VÀNG (yellow) đồng hồ phía sau con cá sấu"], answerVi: "Tô màu HỒNG (pink) đồng hồ phía sau con cá sấu" },
          { id: "ST3_L4_C4", start: 130.0, end: 145.0, scriptEn: "Find the clock **between the watermelons and the carrots**. Colour it **grey**.", optionsVi: ["Tô màu XANH DƯƠNG (blue) đồng hồ giữa dưa hấu và cà rốt", "Tô màu XÁM (grey) đồng hồ giữa dưa hấu và cà rốt", "Tô màu HỒNG (pink) đồng hồ giữa dưa hấu và cà rốt"], answerVi: "Tô màu XÁM (grey) đồng hồ giữa dưa hấu và cà rốt" },
          { id: "ST3_L4_C5", start: 158.0, end: 171.0, scriptEn: "Can I colour the clock **next to the drawing**? Colour it **blue**.", optionsVi: ["Tô màu XANH DƯƠNG (blue) đồng hồ cạnh bức vẽ", "Tô màu VÀNG (yellow) đồng hồ cạnh bức vẽ", "Tô màu NÂU (brown) đồng hồ cạnh bức vẽ"], answerVi: "Tô màu XANH DƯƠNG (blue) đồng hồ cạnh bức vẽ" }
        ],
        questions: [
          { id: "ST3_L4_1", type: "svg_colour", audioSegment: { start: 40.0, end: 55.0 }, prompt: "Câu 1: Tô màu đồng hồ **số 1** trên tranh", script: "Colour the clock **on the tree** **brown**.", answer: "brown" },
          { id: "ST3_L4_2", type: "svg_colour", audioSegment: { start: 69.0, end: 83.0 }, prompt: "Câu 2: Tô màu đồng hồ **số 2** trên tranh", script: "Colour the clock **next to the dog** **yellow**.", answer: "yellow" },
          { id: "ST3_L4_3", type: "svg_colour", audioSegment: { start: 98.0, end: 116.0 }, prompt: "Câu 3: Tô màu đồng hồ **số 3** trên tranh", script: "Colour the clock **behind the crocodile** **pink**.", answer: "pink" },
          { id: "ST3_L4_4", type: "svg_colour", audioSegment: { start: 130.0, end: 145.0 }, prompt: "Câu 4: Tô màu đồng hồ **số 4** trên tranh", script: "Colour the clock **between the watermelons and the carrots** **grey**.", answer: "grey" },
          { id: "ST3_L4_5", type: "svg_colour", audioSegment: { start: 158.0, end: 171.0 }, prompt: "Câu 5: Tô màu đồng hồ **số 5** trên tranh", script: "Colour the clock **next to the drawing** **blue**.", answer: "blue" }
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
          { id: "ST3_RW1_1", type: "tickcross", image: "images/scenes/succeed_t3_RW_p1_1.png", prompt: "1. This is an egg.", answer: "cross" },
          { id: "ST3_RW1_2", type: "tickcross", image: "images/scenes/succeed_t3_RW_p1_2.png", prompt: "2. These are kites.", answer: "tick" },
          { id: "ST3_RW1_3", type: "tickcross", image: "images/scenes/succeed_t3_RW_p1_3.png", prompt: "3. This is a motorbike.", answer: "tick" },
          { id: "ST3_RW1_4", type: "tickcross", image: "images/scenes/succeed_t3_RW_p1_4.png", prompt: "4. These are boys.", answer: "cross" },
          { id: "ST3_RW1_5", type: "tickcross", image: "images/scenes/succeed_t3_RW_p1_5.png", prompt: "5. This is a shop.", answer: "tick" }
        ]
      },
      {
        part: 2,
        title: "Part 2: Look and read. Write YES or NO (Busy Kitchen)",
        instruction: "Bước 1: Hiểu nghĩa 5 câu nhận định trước (ẩn tranh). Đạt ≥80% sẽ mở khóa Bước 2 để nhìn tranh chọn YES / NO!",
        sceneImage: "images/scenes/succeed_t3_RW_p2.png",
        step1Title: "🔒 Bước 1 / 2: Hiểu đúng nghĩa từng câu nhận định (đạt ≥80% để mở khóa tranh nhà bếp)",
        step2ButtonText: "🔓 Tiếp tục → Mở khóa Bước 2: Nhìn tranh chọn YES/NO",
        step1Prep: [
          { id: "T3_RW2_P1", promptEn: "There is milk on the floor.", audioEn: "There is milk on the floor.", optionsVi: ["Có sữa đổ trên sàn nhà.", "Có nước cam trên bàn.", "Có bánh mì trong tủ."], answerVi: "Có sữa đổ trên sàn nhà." },
          { id: "T3_RW2_P2", promptEn: "The dog is sleeping.", audioEn: "The dog is sleeping.", optionsVi: ["Chú chó đang chạy ngoài sân.", "Chú chó đang ngủ.", "Chú chó đang ăn xương."], answerVi: "Chú chó đang ngủ." },
          { id: "T3_RW2_P3", promptEn: "The woman is talking on the phone.", audioEn: "The woman is talking on the phone.", optionsVi: ["Người phụ nữ đang nấu ăn.", "Người phụ nữ đang đọc báo.", "Người phụ nữ đang nói chuyện điện thoại."], answerVi: "Người phụ nữ đang nói chuyện điện thoại." },
          { id: "T3_RW2_P4", promptEn: "The table is green.", audioEn: "The table is green.", optionsVi: ["Chiếc bàn có màu xanh lá.", "Chiếc bàn có màu đỏ.", "Chiếc ghế có màu vàng."], answerVi: "Chiếc bàn có màu xanh lá." },
          { id: "T3_RW2_P5", promptEn: "The man is in the kitchen.", audioEn: "The man is in the kitchen.", optionsVi: ["Người đàn ông đang ở trong phòng ngủ.", "Người đàn ông đang ở trong nhà bếp.", "Người đàn ông đang lái xe ô tô."], answerVi: "Người đàn ông đang ở trong nhà bếp." }
        ],
        questions: [
          { id: "ST3_RW2_1", type: "yesno", prompt: "1. There is milk on the floor.", answer: "yes" },
          { id: "ST3_RW2_2", type: "yesno", prompt: "2. The dog is sleeping.", answer: "no" },
          { id: "ST3_RW2_3", type: "yesno", prompt: "3. The woman is talking on the phone.", answer: "yes" },
          { id: "ST3_RW2_4", type: "yesno", prompt: "4. The table is green.", answer: "yes" },
          { id: "ST3_RW2_5", type: "yesno", prompt: "5. The man is in the kitchen.", answer: "no" }
        ]
      },
      {
        part: 3,
        title: "Part 3: Spelling – Food & Drink (Look at the pictures and write the words)",
        instruction: "Nhìn tranh và các chữ cái xáo trộn, gõ đúng tên món ăn/đồ uống bằng tiếng Anh.",
        questions: [
          { id: "ST3_RW3_1", type: "input", image: "images/scenes/succeed_t3_RW_p3_1.png", prompt: "1. (p, s, i, c, h)", answer: "chips" },
          { id: "ST3_RW3_2", type: "input", image: "images/scenes/succeed_t3_RW_p3_2.png", prompt: "2. (i, c, e, u, j)", answer: "juice" },
          { id: "ST3_RW3_3", type: "input", image: "images/scenes/succeed_t3_RW_p3_3.png", prompt: "3. (m, e, i, l)", answer: "lime" },
          { id: "ST3_RW3_4", type: "input", image: "images/scenes/succeed_t3_RW_p3_4.png", prompt: "4. (n, o, c, t, u, c, o)", answer: "coconut" },
          { id: "ST3_RW3_5", type: "input", image: "images/scenes/succeed_t3_RW_p3_5.png", prompt: "5. (n, e, b, a, s)", answer: "beans" }
        ]
      },
      {
        part: 4,
        title: "Part 4: Read this. Choose a word from the box (My Grandmother)",
        instruction: "Bước 1: Hoàn thành Phần 1A (kho từ) + Phần 1B (hiểu nghĩa từng câu đầy đủ). Đạt ≥80% sẽ mở khóa Bước 2 để gõ trực tiếp vào đoạn văn!",
        sceneImage: "images/scenes/succeed_t3_RW_p4.png",
        step1Title: "🔒 Bước 1 / 2: Phần 1A (Kho từ) + Phần 1B (Hiểu nghĩa từng câu đầy đủ) — Đạt ≥80% để mở khóa Bước 2",
        step2ButtonText: "🔓 Tiếp tục → Mở khóa Bước 2: Nhìn Kho từ & Gõ vào đoạn văn",
        step1Prep: [
          { id: "T3_RW4_A1", section: "1A", sectionTitle: "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ", promptEn: "cake", audioEn: "cake", optionsVi: ["bánh ngọt / bánh kem", "bức tường", "kính mắt"], answerVi: "bánh ngọt / bánh kem" },
          { id: "T3_RW4_A2", section: "1A", promptEn: "lemonade", audioEn: "lemonade", optionsVi: ["nước chanh", "con mèo", "con bò"], answerVi: "nước chanh" },
          { id: "T3_RW4_A3", section: "1A", promptEn: "wall", audioEn: "wall", optionsVi: ["bức tường", "đôi mắt", "những bông hoa"], answerVi: "bức tường" },
          { id: "T3_RW4_A4", section: "1A", promptEn: "cat", audioEn: "cat", optionsVi: ["con bò", "con mèo", "nước chanh"], answerVi: "con mèo" },
          { id: "T3_RW4_A5", section: "1A", promptEn: "glasses", audioEn: "glasses", optionsVi: ["cặp kính mắt", "bức tường", "bánh ngọt"], answerVi: "cặp kính mắt" },
          { id: "T3_RW4_B1", section: "1B", sectionTitle: "Phần 1B – Hiểu nghĩa từng câu đầy đủ (vẫn để trống phần cần điền)", promptEn: "She **makes us ___ with fruit and chocolate**.", audioEn: "She makes us food with fruit and chocolate.", optionsVi: ["Bà làm cho chúng em ... có trái cây và sô-cô-la.", "Bà mua cho chúng em một chiếc xe đạp.", "Bà đi ngủ vào buổi trưa."], answerVi: "Bà làm cho chúng em ... có trái cây và sô-cô-la." },
          { id: "T3_RW4_B2", section: "1B", promptEn: "We **drink ___**, too.", audioEn: "We drink too.", optionsVi: ["Chúng em cũng uống ...", "Chúng em ăn tối ở trường.", "Chúng em chơi bóng đá."], answerVi: "Chúng em cũng uống ..." },
          { id: "T3_RW4_B3", section: "1B", promptEn: "We draw many pictures for her and **she puts them on the ___ in her bedroom**.", audioEn: "We draw many pictures for her and she puts them in her bedroom.", optionsVi: ["Chúng em vẽ nhiều tranh tặng bà và bà treo chúng lên ... trong phòng ngủ.", "Bà cất sách vào trong tủ lạnh.", "Chúng em xem tivi cùng bà."], answerVi: "Chúng em vẽ nhiều tranh tặng bà và bà treo chúng lên ... trong phòng ngủ." },
          { id: "T3_RW4_B4", section: "1B", promptEn: "My grandmother **has a small ___**, too. My sister likes playing with it.", audioEn: "My grandmother has a small pet too. My sister likes playing with it.", optionsVi: ["Bà ngoại em cũng có một ... nhỏ. Em gái thích chơi với nó.", "Bà ngoại em có một ngôi nhà rất nhỏ.", "Bà ngoại em không thích động vật."], answerVi: "Bà ngoại em cũng có một ... nhỏ. Em gái thích chơi với nó." },
          { id: "T3_RW4_B5", section: "1B", promptEn: "My grandma has **white hair** and **she wears ___**.", audioEn: "My grandma has white hair and she wears them.", optionsVi: ["Bà ngoại tóc trắng và bà đeo ...", "Bà ngoại tóc đen và đội mũ đỏ.", "Bà ngoại đang đi dạo ngoài công viên."], answerVi: "Bà ngoại tóc trắng và bà đeo ..." }
        ],
        wordBank: [
          { word: "flowers", image: "images/vocab/wb_t3_flowers.png", isExample: true },
          { word: "wall", image: "images/vocab/wb_t3_wall.png" },
          { word: "cake", image: "images/vocab/wb_t3_cake.png" },
          { word: "cat", image: "images/vocab/wb_t3_cat.png" },
          { word: "lemonade", image: "images/vocab/wb_t3_lemonade.png" },
          { word: "eyes", image: "images/vocab/wb_t3_eyes.png" },
          { word: "glasses", image: "images/vocab/wb_t3_glasses.png" },
          { word: "cow", image: "images/vocab/wb_t3_cow.png" }
        ],
        passage: "My grandmother lives in a big house with a nice garden. There are many <b>flowers</b> in her garden. My sister and I like going to her house. She makes us <b>(1) _____</b> with fruit and chocolate. We drink <b>(2) _____</b>, too. We draw many pictures for her and she puts them on the <b>(3) _____</b> in her bedroom. My grandmother has a small <b>(4) _____</b>, too. My sister likes playing with it. My grandma has white hair and she wears <b>(5) _____</b>.",
        questions: [
          { id: "ST3_RW4_1", type: "input", isWordBankInput: true, prompt: "Chỗ trống (1)", answer: "cake" },
          { id: "ST3_RW4_2", type: "input", isWordBankInput: true, prompt: "Chỗ trống (2)", answer: "lemonade" },
          { id: "ST3_RW4_3", type: "input", isWordBankInput: true, prompt: "Chỗ trống (3)", answer: "wall" },
          { id: "ST3_RW4_4", type: "input", isWordBankInput: true, prompt: "Chỗ trống (4)", answer: "cat" },
          { id: "ST3_RW4_5", type: "input", isWordBankInput: true, prompt: "Chỗ trống (5)", answer: "glasses" }
        ]
      },
      {
        part: 5,
        title: "Part 5: Story Pictures – Family Living Room (Write ONE-word answers)",
        instruction: "Bước 1: Hiểu nghĩa 5 câu hỏi tiếng Anh trước. Đạt ≥80% sẽ mở khóa 3 tranh câu chuyện để trả lời 1 từ!",
        storyImages: [
          { src: "images/scenes/succeed_t3_RW_p5_1.png", label: "Picture 1 (Tranh 1)" },
          { src: "images/scenes/succeed_t3_RW_p5_2.png", label: "Picture 2 (Tranh 2)" },
          { src: "images/scenes/succeed_t3_RW_p5_3.png", label: "Picture 3 (Tranh 3)" }
        ],
        step1Title: "🔒 Bước 1 / 2: Hiểu đúng nghĩa của từng câu hỏi (đạt ≥80% để mở khóa 3 tranh câu chuyện)",
        step1Prep: [
          { id: "T3_RW5_P1", promptEn: "What's the mother playing?", optionsVi: ["Mẹ đang chơi nhạc cụ gì?", "Mẹ đang mặc áo màu gì?", "Mẹ đang ở đâu?"], answerVi: "Mẹ đang chơi nhạc cụ gì?" },
          { id: "T3_RW5_P2", promptEn: "What are the children eating?", optionsVi: ["Các bạn nhỏ đang uống gì?", "Các bạn nhỏ đang ăn món gì?", "Các bạn nhỏ đang chơi gì?"], answerVi: "Các bạn nhỏ đang ăn món gì?" },
          { id: "T3_RW5_P3", promptEn: "Where are the mum and dad sitting now?", optionsVi: ["Bố mẹ bây giờ đang ngồi ở đâu?", "Bố mẹ đang làm gì?", "Có mấy người trên ghế?"], answerVi: "Bố mẹ bây giờ đang ngồi ở đâu?" },
          { id: "T3_RW5_P4", promptEn: "What's the dog doing now?", optionsVi: ["Chú chó màu gì?", "Chú chó bây giờ đang làm gì?", "Chú chó ở đâu?"], answerVi: "Chú chó bây giờ đang làm gì?" },
          { id: "T3_RW5_P5", promptEn: "What are the girls doing?", optionsVi: ["Các bạn gái đang làm gì?", "Các bạn gái mặc gì?", "Có mấy bạn gái?"], answerVi: "Các bạn gái đang làm gì?" }
        ],
        questions: [
          { id: "ST3_RW5_1", type: "input", prompt: "1. What's the mother playing? (Picture 1) → the _____", answer: "piano" },
          { id: "ST3_RW5_2", type: "input", prompt: "2. What are the children eating? (Picture 2) → _____", answer: "burgers", altAnswers: ["burger"] },
          { id: "ST3_RW5_3", type: "input", prompt: "3. Where are the mum and dad sitting now? (Picture 2) → on the _____", answer: "sofa" },
          { id: "ST3_RW5_4", type: "input", prompt: "4. What's the dog doing now? (Picture 3) → _____", answer: "eating" },
          { id: "ST3_RW5_5", type: "input", prompt: "5. What are the girls doing? (Picture 3) → _____", answer: "reading" }
        ]
      }
    ]
  },

  speaking: {
    interactive: {
      sceneImage: "images/scenes/succeed_t3_S_scene.png",
      hotspots: {
        television: { x: 92, y: 55, r: 14, rh: 22, label: "television" },
        camera:     { x: 94, y: 34, r: 10, rh: 12, label: "camera" },
        window:     { x: 74, y: 24, r: 22, rh: 28, label: "window" },
        boats:      { x: 73, y: 41, r: 16, rh: 16, label: "boats" },
        girl_bed:   { x: 19, y: 55, r: 20, rh: 28, label: "girl on the bed" },
        girl_floor: { x: 84, y: 72, r: 16, rh: 28, label: "girl on the floor" }
      },
      pointHotspotKeys: ["television", "camera", "window", "boats", "girl_bed", "girl_floor"],
      dropZones: {
        on_bed:              { x: 31, y: 66 },
        in_front_of_bookcase:{ x: 48, y: 64 },
        between_radio_phone: { x: 66, y: 51 }
      },
      part1Cards: [
        { id: "giraffe",    label: "giraffe",    image: "images/scenes/obj_t3_giraffe.png" },
        { id: "car",        label: "car",        image: "images/scenes/obj_t3_car.png" },
        { id: "watch",      label: "watch",      image: "images/scenes/obj_t3_watch.png" },
        { id: "orange",     label: "orange",     image: "images/scenes/obj_t3_orange.png" },
        { id: "horse",      label: "horse",      image: "images/scenes/obj_t3_horse.png" },
        { id: "skateboard", label: "skateboard", image: "images/scenes/obj_t3_skateboard.png" },
        { id: "armchair",   label: "armchair",   image: "images/scenes/obj_t3_armchair.png" },
        { id: "piano",      label: "piano",      image: "images/scenes/obj_t3_piano.png" }
      ],
      steps: [
        { id: "SP_INTRO", partLabel: "Mở đầu (Intro)", mode: "speak", examinerEn: "Hello. My name's Ms Smith. What's your name?", questionVi: "Xin chào. Tên cô là Ms Smith. Tên con là gì?", backupEn: "What's your name?", evalType: "open", topic: "name", sampleAnswer: "Hello! My name's Minh Anh." },
        { id: "SP_P1_INTRO", partLabel: "Part 1: Bedroom Scene (Giới thiệu)", mode: "scene_intro", highlightKey: "television", examinerEn: "Look at this. This is a bedroom. It's a nice bedroom. Here's a television.", hintVi: "Quan sát phòng ngủ và chiếc tivi (television) được khoanh sáng rồi bấm Tiếp tục." },
        { id: "SP_P1_CAMERA", partLabel: "Part 1: Chạm đồ vật trên tranh (1/2)", mode: "point_scene", targetKey: "camera", examinerEn: "Where's the camera?", questionVi: "Chiếc máy ảnh ở đâu?", backupEn: "Is this the camera?", hintVi: "Chạm trực tiếp vào chiếc máy ảnh (camera) trong hộc tủ bên trái." },
        { id: "SP_P1_WINDOW", partLabel: "Part 1: Chạm đồ vật trên tranh (2/2)", mode: "point_scene", targetKey: "window", examinerEn: "Where's the window?", questionVi: "Cửa sổ ở đâu?", backupEn: "Is this the window?", hintVi: "Chạm trực tiếp vào khung cửa sổ (window) phía trên." },
        { id: "SP_P1_GIRAFFE", partLabel: "Part 1: Thẻ đồ vật 1/3 – Giraffe", mode: "pick_and_place", cardId: "giraffe", dropZoneKey: "on_bed", pickExaminerEn: "Now look at these. Which is the giraffe?", pickHintVi: "Tìm và chạm đúng thẻ con hươu cao cổ (giraffe) trong 8 thẻ.", placeExaminerEn: "I'm putting the giraffe next to the radio. Now you put the giraffe on the bed.", placeBackupEn: "Where's the bed? On the bed.", placeHintVi: "Kéo thả thẻ hươu cao cổ đặt lên trên chiếc giường tròn (on the bed)." },
        { id: "SP_P1_CAR", partLabel: "Part 1: Thẻ đồ vật 2/3 – Car", mode: "pick_and_place", cardId: "car", dropZoneKey: "in_front_of_bookcase", pickExaminerEn: "Which is the car?", pickHintVi: "Tìm và chạm đúng thẻ chiếc ô tô (car) trong 8 thẻ.", placeExaminerEn: "Put the car in front of the bookcase.", placeBackupEn: "Where's the bookcase? In front of the bookcase.", placeHintVi: "Kéo thả thẻ chiếc ô tô đặt phía trước tủ sách (bên trái tranh)." },
        { id: "SP_P1_WATCH", partLabel: "Part 1: Thẻ đồ vật 3/3 – Watch", mode: "pick_and_place", cardId: "watch", dropZoneKey: "between_radio_phone", pickExaminerEn: "Which is the watch?", pickHintVi: "Tìm và chạm đúng thẻ chiếc đồng hồ đeo tay (watch) trong 8 thẻ.", placeExaminerEn: "Put the watch between the radio and the phone.", placeBackupEn: "Where are the radio and the phone? Between the radio and the phone.", placeHintVi: "Kéo thả thẻ đồng hồ đeo tay đặt ở giữa đài radio đỏ và điện thoại bàn." },
        { id: "SP_P2_BOATS_1", partLabel: "Part 2: Chi tiết tranh (Boats – Câu 1/3)", mode: "scene_speak", highlightKey: "boats", examinerEn: "Now, what are these?", questionVi: "Đây là những cái gì?", backupEn: "Are these boats?", evalType: "fixed", keywords: ["boat", "boats"], sampleAnswer: "They're boats." },
        { id: "SP_P2_BOATS_2", partLabel: "Part 2: Chi tiết tranh (Boats – Câu 2/3)", mode: "scene_speak", highlightKey: "boats", examinerEn: "What colour are they?", questionVi: "Chúng có màu gì?", backupEn: "Are they green?", evalType: "fixed", keywords: ["green"], sampleAnswer: "They're green." },
        { id: "SP_P2_BOATS_3", partLabel: "Part 2: Chi tiết tranh (Boats – Câu 3/3)", mode: "scene_speak", highlightKey: "boats", examinerEn: "How many boats are there?", questionVi: "Có bao nhiêu chiếc thuyền?", backupEn: "Are there two? Three?", evalType: "fixed", keywords: ["three", "3"], sampleAnswer: "Three. / There are three boats." },
        { id: "SP_P2_GIRLBED", partLabel: "Part 2: Chi tiết tranh (Girl on the bed)", mode: "scene_speak", highlightKey: "girl_bed", examinerEn: "What's the girl doing?", questionVi: "Bạn gái trên giường đang làm gì?", backupEn: "Is she listening to the radio?", evalType: "fixed", keywords: ["listen", "listening", "radio", "music", "lying", "lie", "bed", "relaxing"], sampleAnswer: "She's listening to the radio." },
        { id: "SP_P2_GIRLFLOOR", partLabel: "Part 2: Chi tiết tranh (Girl on the floor)", mode: "scene_speak", highlightKey: "girl_floor", examinerEn: "Tell me about this girl.", questionVi: "Hãy kể cho cô nghe về bạn gái ngồi dưới sàn.", backupEn: "What colour is her hair? What's she wearing?", evalType: "describe", keywords: ["brown", "hair", "blue", "dress", "painting", "paint", "drawing", "draw", "floor", "sitting", "sit", "girl", "she is", "she's", "wearing"], sampleAnswer: "She's got brown hair. She's wearing a blue dress." },
        { id: "SP_P3_ORANGE_1", partLabel: "Part 3.1: Object Card – Orange (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t3_orange.png", examinerEn: "What's this?", questionVi: "Đây là quả gì?", backupEn: "Is this an orange?", evalType: "fixed", keywords: ["orange", "oranges"], sampleAnswer: "It's an orange." },
        { id: "SP_P3_ORANGE_2", partLabel: "Part 3.1: Object Card – Orange (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t3_orange.png", examinerEn: "Do you like drinking orange juice?", questionVi: "Con có thích uống nước cam không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do." },
        { id: "SP_P3_ORANGE_3", partLabel: "Part 3.1: Object Card – Orange (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t3_orange.png", examinerEn: "What's your favourite fruit?", questionVi: "Loại trái cây yêu thích nhất của con là gì?", backupEn: "Do you like apples or pears?", evalType: "open", topic: "fruit", sampleAnswer: "My favourite fruit is apple / mango." },
        { id: "SP_P3_HORSE_1", partLabel: "Part 3.2: Object Card – Horse (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t3_horse.png", examinerEn: "What's this?", questionVi: "Đây là con gì?", backupEn: "Is it a horse?", evalType: "fixed", keywords: ["horse", "horses"], sampleAnswer: "It's a horse." },
        { id: "SP_P3_HORSE_2", partLabel: "Part 3.2: Object Card – Horse (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t3_horse.png", examinerEn: "Can you ride a horse?", questionVi: "Con có biết cưỡi ngựa không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "No, I can't." },
        { id: "SP_P3_HORSE_3", partLabel: "Part 3.2: Object Card – Horse (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t3_horse.png", examinerEn: "Which animal would you like to have?", questionVi: "Con muốn nuôi con vật nào?", backupEn: "Would you like to have a cat or a fish?", evalType: "open", topic: "animal", sampleAnswer: "I would like to have a cat / a dog." },
        { id: "SP_P3_SKATE_1", partLabel: "Part 3.3: Object Card – Skateboard (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t3_skateboard.png", examinerEn: "What's this?", questionVi: "Đây là cái gì?", backupEn: "Is this a skateboard?", evalType: "fixed", keywords: ["skateboard", "board"], sampleAnswer: "It's a skateboard." },
        { id: "SP_P3_SKATE_2", partLabel: "Part 3.3: Object Card – Skateboard (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t3_skateboard.png", examinerEn: "Do you like skateboarding?", questionVi: "Con có thích trượt ván không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do. / No, I don't." },
        { id: "SP_P3_SKATE_3", partLabel: "Part 3.3: Object Card – Skateboard (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t3_skateboard.png", examinerEn: "Which is your favourite sport?", questionVi: "Môn thể thao yêu thích nhất của con là gì?", backupEn: "Do you like playing hockey or tennis?", evalType: "open", topic: "sport", sampleAnswer: "My favourite sport is football / badminton." },
        { id: "SP_P3_ARMCHAIR_1", partLabel: "Part 3.4: Object Card – Armchair (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t3_armchair.png", examinerEn: "What's this?", questionVi: "Đây là cái gì?", backupEn: "Is this an armchair?", evalType: "fixed", keywords: ["armchair", "chair"], sampleAnswer: "It's an armchair." },
        { id: "SP_P3_ARMCHAIR_2", partLabel: "Part 3.4: Object Card – Armchair (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t3_armchair.png", examinerEn: "Do you have an armchair in your living room?", questionVi: "Phòng khách nhà con có ghế bành không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do." },
        { id: "SP_P3_ARMCHAIR_3", partLabel: "Part 3.4: Object Card – Armchair (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t3_armchair.png", examinerEn: "What colour is your armchair?", questionVi: "Chiếc ghế bành nhà con màu gì?", backupEn: "Is your armchair red or green?", evalType: "fixed", keywords: ["red", "green", "blue", "brown", "white", "black", "grey", "gray", "yellow", "beige", "orange"], sampleAnswer: "It's red / brown." },
        { id: "SP_P4_1", partLabel: "Part 4: Câu hỏi cá nhân (Câu 1/3)", mode: "speak", examinerEn: "Now, do you like eating meatballs?", questionVi: "Con có thích ăn thịt viên không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do." },
        { id: "SP_P4_2", partLabel: "Part 4: Câu hỏi cá nhân (Câu 2/3)", mode: "speak", examinerEn: "Who cooks dinner at your home?", questionVi: "Ở nhà con ai là người nấu bữa tối?", backupEn: "Does your mum or sister cook dinner?", evalType: "open", topic: "people", sampleAnswer: "My mum cooks dinner." },
        { id: "SP_P4_3", partLabel: "Part 4: Câu hỏi cá nhân (Câu 3/3)", mode: "speak", examinerEn: "Which is your favourite food?", questionVi: "Món ăn yêu thích nhất của con là gì?", backupEn: "Do you like chicken with potatoes?", evalType: "open", topic: "food", sampleAnswer: "My favourite food is chicken with potatoes / pizza." },
        { id: "SP_CLOSING", partLabel: "Kết thúc Speaking", mode: "closing", examinerEn: "OK. Thank you. Goodbye.", sampleAnswer: "Thank you. Goodbye!" }
      ]
    },
    parts: []
  }
};
