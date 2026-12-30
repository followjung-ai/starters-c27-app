/**
 * SUCCEED IN STARTERS – TEST 6, TEST 7 & TEST 8 (GOLD STANDARD 100% CHÍNH XÁC TỪ SÁCH & MP3 GỐC)
 */
window.SUCCEED_TEST_6 = {
  id: "SUCCEED_T6",
  series: "Succeed in Starters (8 Practice Tests)",
  seriesKey: "succeed",
  name: "Succeed in Starters – Test 6 (Full MP3 + 2D chuẩn gốc)",
  subtitle: "Bedroom Friends • Dogs • Park Kite Speaking (100% đúng sách & MP3 gốc)",
  badge: "⭐ Chuẩn MP3 gốc",

  listening: {
    parts: [
      {
        part: 1,
        title: "Part 1: Listen and draw lines (Bedroom Friends)",
        instruction: "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để nối tên 5 bạn nhỏ!",
        audioUrl: "audio/succeed_t6_L_p1.mp3",
        sceneKey: "succeed_t6_L_p1",
        idPrefix: "ST6_L1",
        fallbackSpeech: "1. Grace is next to the dog wearing pink shoes. 2. Ben is next to a toy lorry. 3. Hugo is holding a robot wearing a grey hat. 4. Sam is in the yellow jacket with his foot on a ball. 5. Eva is in the blue dress.",
        step1Clips: [
          { id: "ST6_L1_C1", start: 79.0, end: 97.0, scriptEn: "That's a beautiful **dog**. Who's the girl **next to it**? Her name's **Grace**. She likes **pink shoes**.", optionsVi: ["Grace là bạn gái đứng cạnh chú chó và đi giày hồng", "Grace là bạn gái mặc váy xanh dương", "Grace là cậu bé cầm rô-bốt"], answerVi: "Grace là bạn gái đứng cạnh chú chó và đi giày hồng" },
          { id: "ST6_L1_C2", start: 98.0, end: 117.0, scriptEn: "And this is **Ben**. He's **next to a toy lorry**.", optionsVi: ["Ben là cậu bé mặc áo khoác vàng đặt chân lên bóng", "Ben là cậu bé đứng cạnh chiếc xe tải đồ chơi", "Ben là cậu bé đứng trên giường"], answerVi: "Ben là cậu bé đứng cạnh chiếc xe tải đồ chơi" },
          { id: "ST6_L1_C3", start: 117.0, end: 139.0, scriptEn: "Who's that boy? He's **holding a robot**. He's wearing a **grey hat**. His name's **Hugo**.", optionsVi: ["Hugo là cậu bé đội mũ xám đang cầm rô-bốt", "Hugo là cậu bé đứng cạnh xe tải đồ chơi", "Hugo là cậu bé mặc áo khoác vàng"], answerVi: "Hugo là cậu bé đội mũ xám đang cầm rô-bốt" },
          { id: "ST6_L1_C4", start: 139.0, end: 149.0, scriptEn: "Who's the boy in the **yellow jacket**? That's **Sam**. His **foot's on a ball**.", optionsVi: ["Sam là cậu bé cầm rô-bốt", "Sam là cậu bé mặc áo khoác vàng đặt chân lên quả bóng", "Sam là cậu bé đứng trên giường"], answerVi: "Sam là cậu bé mặc áo khoác vàng đặt chân lên quả bóng" },
          { id: "ST6_L1_C5", start: 149.0, end: 167.0, scriptEn: "And who's the girl in the **blue dress**? Her name's **Eva**. She's wearing **pink shoes**, too!", optionsVi: ["Eva là bạn gái mặc váy hồng cạnh chú chó", "Eva là bạn gái mặc váy xanh dương đi giày hồng", "Eva là bạn gái đội mũ nâu ôm bóng"], answerVi: "Eva là bạn gái mặc váy xanh dương đi giày hồng" }
        ],
        questions: [
          { id: "ST6_L1_1", type: "svg_match", audioSegment: { start: 79.0, end: 97.0 }, prompt: "Câu 1: Nối tên vào bạn **số 1** (girl next to the dog, pink shoes)", script: "Her name's **Grace**, next to the **dog**.", answer: "Grace" },
          { id: "ST6_L1_2", type: "svg_match", audioSegment: { start: 98.0, end: 117.0 }, prompt: "Câu 2: Nối tên vào bạn **số 2** (boy next to the toy lorry)", script: "This is **Ben**, next to a **toy lorry**.", answer: "Ben" },
          { id: "ST6_L1_3", type: "svg_match", audioSegment: { start: 117.0, end: 139.0 }, prompt: "Câu 3: Nối tên vào bạn **số 3** (boy holding a robot, grey hat)", script: "His name's **Hugo**, holding a **robot**.", answer: "Hugo" },
          { id: "ST6_L1_4", type: "svg_match", audioSegment: { start: 139.0, end: 149.0 }, prompt: "Câu 4: Nối tên vào bạn **số 4** (boy in yellow jacket, foot on ball)", script: "That's **Sam**, in the **yellow jacket**.", answer: "Sam" },
          { id: "ST6_L1_5", type: "svg_match", audioSegment: { start: 149.0, end: 167.0 }, prompt: "Câu 5: Nối tên vào bạn **số 5** (girl in blue dress, pink shoes)", script: "Her name's **Eva**, in the **blue dress**.", answer: "Eva" }
        ]
      },
      {
        part: 2,
        title: "Part 2: Listen and write a name or a number (School Shop)",
        instruction: "Bước 1: Nghe hiểu từng câu thoại mua đồ dùng học tập. Qua Bước 1 sẽ mở khóa ô điền Tên / Số!",
        audioUrl: "audio/succeed_t6_L_p2.mp3",
        fallbackSpeech: "1. Twelve rubbers. 2. Six rulers. 3. Class 7. 4. Miss Green, G-R-E-E-N. 5. Alex, A-L-E-X.",
        step1Clips: [
          { id: "ST6_L2_C1", start: 57.0, end: 67.0, scriptEn: "Do you want rubbers? Yes, can I have **twelve** rubbers, please?", optionsVi: ["Bạn muốn mua 12 cục tẩy (twelve)", "Bạn muốn mua 6 cục tẩy (six)", "Bạn muốn mua 15 cục tẩy (fifteen)"], answerVi: "Bạn muốn mua 12 cục tẩy (twelve)" },
          { id: "ST6_L2_C2", start: 67.0, end: 88.0, scriptEn: "And I'd like **six** rulers, please. Six long rulers.", optionsVi: ["Bạn muốn mua 12 cái thước (twelve)", "Bạn muốn mua 6 cái thước (six)", "Bạn muốn mua 7 cái thước (seven)"], answerVi: "Bạn muốn mua 6 cái thước (six)" },
          { id: "ST6_L2_C3", start: 98.0, end: 116.0, scriptEn: "And which class are you in? I'm in **class seven**.", optionsVi: ["Bạn học lớp 6 (six)", "Bạn học lớp 12 (twelve)", "Bạn học lớp 7 (seven)"], answerVi: "Bạn học lớp 7 (seven)" },
          { id: "ST6_L2_C4", start: 116.0, end: 141.0, isNameSpelling: true, spellWord: "Green", scriptEn: "What's your teacher's name? Her name's Miss **Green**. **G-R-E-E-N**.", optionsVi: ["Cô giáo tên là Miss Green (G-R-E-E-N)", "Cô giáo tên là Miss Flower (F-L-O-W-E-R)", "Cô giáo tên là Miss Grace (G-R-A-C-E)"], answerVi: "Cô giáo tên là Miss Green (G-R-E-E-N)" },
          { id: "ST6_L2_C5", start: 146.0, end: 165.0, isNameSpelling: true, spellWord: "Alex", scriptEn: "And what's your name? I'm **Alex**. That's **A-L-E-X**.", optionsVi: ["Bạn nhỏ tên là Ben (B-E-N)", "Bạn nhỏ tên là Alex (A-L-E-X)", "Bạn nhỏ tên là Sam (S-A-M)"], answerVi: "Bạn nhỏ tên là Alex (A-L-E-X)" }
        ],
        questions: [
          { id: "ST6_L2_1", type: "input", audioSegment: { start: 57.0, end: 67.0 }, prompt: "1. How many **rubbers** does the boy want?", script: "Can I have **twelve** rubbers, please?", answer: "12", altAnswers: ["twelve"] },
          { id: "ST6_L2_2", type: "input", audioSegment: { start: 67.0, end: 88.0 }, prompt: "2. How many **rulers** does he want?", script: "I'd like **six** rulers, please.", answer: "6", altAnswers: ["six"] },
          { id: "ST6_L2_3", type: "input", audioSegment: { start: 98.0, end: 116.0 }, prompt: "3. Which **class** is the boy in?", script: "I'm in **class seven**.", answer: "7", altAnswers: ["seven"] },
          { id: "ST6_L2_4", type: "input", isNameSpelling: true, spellWord: "Green", audioSegment: { start: 116.0, end: 141.0 }, prompt: "4. What is his **teacher's** name? → Miss _____", script: "Her name's Miss **Green** (**G-R-E-E-N**).", answer: "Green", altAnswers: ["green"] },
          { id: "ST6_L2_5", type: "input", isNameSpelling: true, spellWord: "Alex", audioSegment: { start: 146.0, end: 165.0 }, prompt: "5. What is the **boy's** name?", script: "I'm **Alex** (**A-L-E-X**).", answer: "Alex", altAnswers: ["alex"] }
        ]
      },
      {
        part: 3,
        title: "Part 3: Listen and tick (✓) A, B or C",
        instruction: "Bước 1: Nghe hiểu 5 đoạn hội thoại MP3 gốc. Qua Bước 1 sẽ mở khóa 3 thẻ hình A, B, C để bấm chọn trực tiếp!",
        audioUrl: "audio/succeed_t6_L_p3.mp3",
        fallbackSpeech: "1. Anna's dinner is fish, chips and peas. 2. The cat is sleeping under the bed. 3. Nick wants a new computer. 4. Sam's favourite sport is hockey. 5. Lucy's new doll is behind the chair.",
        step1Clips: [
          { id: "ST6_L3_C1", start: 45.0, end: 57.0, scriptEn: "Mum, what's for dinner today? It's **fish and chips**, Anna. Can I have some **peas**, too? Yes.", optionsVi: ["Bữa tối của Anna là cá, khoai tây chiên và đậu Hà Lan", "Bữa tối của Anna chỉ có cá và khoai tây", "Bữa tối của Anna là gà và cà rốt"], answerVi: "Bữa tối của Anna là cá, khoai tây chiên và đậu Hà Lan" },
          { id: "ST6_L3_C2", start: 64.0, end: 80.0, scriptEn: "Is the cat in the garden? No. Living room? No, it's in the bedroom. It's **sleeping under the bed**.", optionsVi: ["Con mèo đang chơi ngoài vườn (in the garden)", "Con mèo đang ngủ dưới gầm giường (under the bed)", "Con mèo đang ngồi trên ghế sofa (on the sofa)"], answerVi: "Con mèo đang ngủ dưới gầm giường (under the bed)" },
          { id: "ST6_L3_C3", start: 91.0, end: 112.0, scriptEn: "I have a camera and a radio. I want a **new computer**.", optionsVi: ["Nick muốn một chiếc máy ảnh mới (new camera)", "Nick muốn một chiếc đài radio mới (new radio)", "Nick muốn một chiếc máy tính mới (new computer)"], answerVi: "Nick muốn một chiếc máy tính mới (new computer)" },
          { id: "ST6_L3_C4", start: 123.0, end: 141.0, scriptEn: "Football? No. Tennis? My sister likes tennis, but my favourite sport is **hockey**.", optionsVi: ["Môn thể thao yêu thích của Sam là bóng đá (football)", "Môn thể thao yêu thích của Sam là khúc côn cầu (hockey)", "Môn thể thao yêu thích của Sam là quần vợt (tennis)"], answerVi: "Môn thể thao yêu thích của Sam là khúc côn cầu (hockey)" },
          { id: "ST6_L3_C5", start: 147.0, end: 166.0, scriptEn: "Is it in the box or on the bookcase? No, I can see it now. It's **behind the chair**.", optionsVi: ["Búp bê ở trong hộp (in the box)", "Búp bê ở trên tủ sách (on the bookcase)", "Búp bê ở phía sau cái ghế (behind the chair)"], answerVi: "Búp bê ở phía sau cái ghế (behind the chair)" }
        ],
        questions: [
          { id: "ST6_L3_1", audioSegment: { start: 38.0, end: 57.0 }, prompt: "1. What's **Anna's dinner** today?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t6_L_p3_q1_A.png" }, { letter: "B", src: "images/scenes/succeed_t6_L_p3_q1_B.png" }, { letter: "C", src: "images/scenes/succeed_t6_L_p3_q1_C.png" }], options: ["A", "B", "C"], answer: "A", script: "It's **fish, chips and peas**." },
          { id: "ST6_L3_2", audioSegment: { start: 58.0, end: 80.0 }, prompt: "2. Where's the **cat**?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t6_L_p3_q2_A.png" }, { letter: "B", src: "images/scenes/succeed_t6_L_p3_q2_B.png" }, { letter: "C", src: "images/scenes/succeed_t6_L_p3_q2_C.png" }], options: ["A", "B", "C"], answer: "B", script: "It's **sleeping under the bed**." },
          { id: "ST6_L3_3", audioSegment: { start: 81.0, end: 112.0 }, prompt: "3. What does **Nick** want for his birthday?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t6_L_p3_q3_A.png" }, { letter: "B", src: "images/scenes/succeed_t6_L_p3_q3_B.png" }, { letter: "C", src: "images/scenes/succeed_t6_L_p3_q3_C.png" }], options: ["A", "B", "C"], answer: "C", script: "I want a **new computer**." },
          { id: "ST6_L3_4", audioSegment: { start: 115.0, end: 141.0 }, prompt: "4. What sport does **Sam** like playing?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t6_L_p3_q4_A.png" }, { letter: "B", src: "images/scenes/succeed_t6_L_p3_q4_B.png" }, { letter: "C", src: "images/scenes/succeed_t6_L_p3_q4_C.png" }], options: ["A", "B", "C"], answer: "C", script: "My favourite sport is **hockey**." },
          { id: "ST6_L3_5", audioSegment: { start: 141.0, end: 166.0 }, prompt: "5. Where is **Lucy's new doll**?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t6_L_p3_q5_A.png" }, { letter: "B", src: "images/scenes/succeed_t6_L_p3_q5_B.png" }, { letter: "C", src: "images/scenes/succeed_t6_L_p3_q5_C.png" }], options: ["A", "B", "C"], answer: "B", script: "It's **behind the chair**." }
        ]
      },
      {
        part: 4,
        title: "Part 4: Listen and colour the monkeys (Tô màu 5 chú khỉ)",
        instruction: "Bước 1: Nghe hiểu vị trí & màu sắc 5 chú khỉ từ MP3 gốc. Qua Bước 1 sẽ mở khóa tranh tô màu!",
        audioUrl: "audio/succeed_t6_L_p4.mp3",
        sceneKey: "succeed_t6_L_p4",
        idPrefix: "ST6_L4",
        fallbackSpeech: "1. Colour the monkey on the chair orange. 2. Colour the monkey under the tree black. 3. Colour the monkey behind the cat red. 4. Colour the monkey in front of the flowers grey. 5. Colour the monkey between the boys green.",
        step1Clips: [
          { id: "ST6_L4_C1", start: 40.0, end: 56.0, scriptEn: "Now find the monkey **on the chair**. Colour that monkey **orange**.", optionsVi: ["Tô màu CAM (orange) chú khỉ trên cái ghế", "Tô màu ĐEN (black) chú khỉ trên cái ghế", "Tô màu ĐỎ (red) chú khỉ sau con mèo"], answerVi: "Tô màu CAM (orange) chú khỉ trên cái ghế" },
          { id: "ST6_L4_C2", start: 70.0, end: 85.0, scriptEn: "Look at the monkey **under the tree**. Colour it **black**.", optionsVi: ["Tô màu XÁM (grey) chú khỉ dưới gốc cây", "Tô màu ĐEN (black) chú khỉ dưới gốc cây", "Tô màu XANH LÁ (green) chú khỉ giữa hai bạn trai"], answerVi: "Tô màu ĐEN (black) chú khỉ dưới gốc cây" },
          { id: "ST6_L4_C3", start: 99.0, end: 116.0, scriptEn: "Now colour the monkey **behind the cat** **red**.", optionsVi: ["Tô màu ĐỎ (red) chú khỉ phía sau con mèo", "Tô màu CAM (orange) chú khỉ phía sau con mèo", "Tô màu ĐEN (black) chú khỉ phía sau con mèo"], answerVi: "Tô màu ĐỎ (red) chú khỉ phía sau con mèo" },
          { id: "ST6_L4_C4", start: 130.0, end: 145.0, scriptEn: "There's a monkey **in front of the flowers**. Colour it **grey**.", optionsVi: ["Tô màu XANH LÁ (green) chú khỉ trước khóm hoa", "Tô màu XÁM (grey) chú khỉ phía trước khóm hoa", "Tô màu ĐỎ (red) chú khỉ trước khóm hoa"], answerVi: "Tô màu XÁM (grey) chú khỉ phía trước khóm hoa" },
          { id: "ST6_L4_C5", start: 159.0, end: 175.0, scriptEn: "Can you see the monkey **between the boys**? Colour this monkey **green**.", optionsVi: ["Tô màu XANH LÁ (green) chú khỉ giữa hai bạn trai", "Tô màu CAM (orange) chú khỉ giữa hai bạn trai", "Tô màu XÁM (grey) chú khỉ giữa hai bạn trai"], answerVi: "Tô màu XANH LÁ (green) chú khỉ giữa hai bạn trai" }
        ],
        questions: [
          { id: "ST6_L4_1", type: "svg_colour", audioSegment: { start: 40.0, end: 56.0 }, prompt: "Câu 1: Tô màu chú khỉ **số 1** (on the chair)", script: "Colour the monkey **on the chair** **orange**.", answer: "orange" },
          { id: "ST6_L4_2", type: "svg_colour", audioSegment: { start: 70.0, end: 85.0 }, prompt: "Câu 2: Tô màu chú khỉ **số 2** (under the tree)", script: "Colour the monkey **under the tree** **black**.", answer: "black" },
          { id: "ST6_L4_3", type: "svg_colour", audioSegment: { start: 99.0, end: 116.0 }, prompt: "Câu 3: Tô màu chú khỉ **số 3** (behind the cat)", script: "Colour the monkey **behind the cat** **red**.", answer: "red" },
          { id: "ST6_L4_4", type: "svg_colour", audioSegment: { start: 130.0, end: 145.0 }, prompt: "Câu 4: Tô màu chú khỉ **số 4** (in front of the flowers)", script: "Colour the monkey **in front of the flowers** **grey**.", answer: "grey" },
          { id: "ST6_L4_5", type: "svg_colour", audioSegment: { start: 159.0, end: 175.0 }, prompt: "Câu 5: Tô màu chú khỉ **số 5** (between the boys)", script: "Colour the monkey **between the boys** **green**.", answer: "green" }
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
          { id: "ST6_RW1_1", type: "tickcross", image: "images/scenes/succeed_t6_RW_p1_1.png", prompt: "1. This is a foot.", answer: "cross" },
          { id: "ST6_RW1_2", type: "tickcross", image: "images/scenes/succeed_t6_RW_p1_2.png", prompt: "2. This is a leg.", answer: "tick" },
          { id: "ST6_RW1_3", type: "tickcross", image: "images/scenes/succeed_t6_RW_p1_3.png", prompt: "3. This is a watch.", answer: "tick" },
          { id: "ST6_RW1_4", type: "tickcross", image: "images/scenes/succeed_t6_RW_p1_4.png", prompt: "4. These are cars.", answer: "cross" },
          { id: "ST6_RW1_5", type: "tickcross", image: "images/scenes/succeed_t6_RW_p1_5.png", prompt: "5. This is a bus.", answer: "tick" }
        ]
      },
      {
        part: 2,
        title: "Part 2: Look and read. Write YES or NO (Living Room)",
        instruction: "Bước 1: Hiểu nghĩa 5 câu nhận định trước (ẩn tranh). Đạt ≥80% sẽ mở khóa Bước 2 để nhìn tranh chọn YES / NO!",
        sceneImage: "images/scenes/succeed_t6_RW_p2.png",
        step1Title: "🔒 Bước 1 / 2: Hiểu đúng nghĩa từng câu nhận định (đạt ≥80% để mở khóa tranh phòng khách)",
        step2ButtonText: "🔓 Tiếp tục → Mở khóa Bước 2: Nhìn tranh chọn YES/NO",
        step1Prep: [
          { id: "T6_RW2_P1", promptEn: "The man is watching TV.", audioEn: "The man is watching TV.", optionsVi: ["Người đàn ông đang xem tivi.", "Người đàn ông đang chơi đàn piano.", "Người đàn ông đang ngủ."], answerVi: "Người đàn ông đang xem tivi." },
          { id: "T6_RW2_P2", promptEn: "There is a cat in the room.", audioEn: "There is a cat in the room.", optionsVi: ["Có một chú chó trong phòng.", "Có một chú mèo ở trong phòng.", "Có hai con gấu bông."], answerVi: "Có một chú mèo ở trong phòng." },
          { id: "T6_RW2_P3", promptEn: "The boy is wearing a red T-shirt.", audioEn: "The boy is wearing a red T-shirt.", optionsVi: ["Cậu bé đang mặc áo thun màu đỏ.", "Cậu bé đang mặc áo xanh dương.", "Cậu bé đang đọc sách."], answerVi: "Cậu bé đang mặc áo thun màu đỏ." },
          { id: "T6_RW2_P4", promptEn: "The woman is playing the piano.", audioEn: "The woman is playing the piano.", optionsVi: ["Người phụ nữ đang nấu ăn.", "Người phụ nữ đang chơi đàn piano.", "Người phụ nữ đang xem tivi."], answerVi: "Người phụ nữ đang chơi đàn piano." },
          { id: "T6_RW2_P5", promptEn: "The girls are sleeping.", audioEn: "The girls are sleeping.", optionsVi: ["Các bạn gái đang ngủ.", "Các bạn gái đang chơi đồ chơi.", "Các bạn gái đang hát."], answerVi: "Các bạn gái đang ngủ." }
        ],
        questions: [
          { id: "ST6_RW2_1", type: "yesno", prompt: "1. The man is watching TV.", answer: "yes" },
          { id: "ST6_RW2_2", type: "yesno", prompt: "2. There is a cat in the room.", answer: "no" },
          { id: "ST6_RW2_3", type: "yesno", prompt: "3. The boy is wearing a red T-shirt.", answer: "no" },
          { id: "ST6_RW2_4", type: "yesno", prompt: "4. The woman is playing the piano.", answer: "yes" },
          { id: "ST6_RW2_5", type: "yesno", prompt: "5. The girls are sleeping.", answer: "no" }
        ]
      },
      {
        part: 3,
        title: "Part 3: Spelling – Fruit & Vegetables (Look at the pictures and write)",
        instruction: "Nhìn tranh rau củ quả và gõ đúng từ tiếng Anh.",
        questions: [
          { id: "ST6_RW3_1", type: "input", image: "images/scenes/succeed_t6_RW_p3_1.png", prompt: "1. (c, o, u, o, c, n, t)", answer: "coconut" },
          { id: "ST6_RW3_2", type: "input", image: "images/scenes/succeed_t6_RW_p3_2.png", prompt: "2. (p, a, o, t, t, o)", answer: "potato" },
          { id: "ST6_RW3_3", type: "input", image: "images/scenes/succeed_t6_RW_p3_3.png", prompt: "3. (e, p, a, i, p, n, p, e, l)", answer: "pineapple" },
          { id: "ST6_RW3_4", type: "input", image: "images/scenes/succeed_t6_RW_p3_4.png", prompt: "4. (l, i, e, m)", answer: "lime" },
          { id: "ST6_RW3_5", type: "input", image: "images/scenes/succeed_t6_RW_p3_5.png", prompt: "5. (n, o, i, n, o)", answer: "onion" }
        ]
      },
      {
        part: 4,
        title: "Part 4: Read this. Choose a word from the box (Dogs)",
        instruction: "Bước 1: Hoàn thành Phần 1A (kho từ) + Phần 1B (hiểu nghĩa từng câu đầy đủ). Đạt ≥80% sẽ mở khóa Bước 2 để gõ trực tiếp vào đoạn văn!",
        sceneImage: "images/scenes/succeed_t6_RW_p4.png",
        step1Title: "🔒 Bước 1 / 2: Phần 1A (Kho từ) + Phần 1B (Hiểu nghĩa từng câu đầy đủ) — Đạt ≥80% để mở khóa Bước 2",
        step2ButtonText: "🔓 Tiếp tục → Mở khóa Bước 2: Nhìn Kho từ & Gõ vào đoạn văn",
        step1Prep: [
          { id: "T6_RW4_A1", section: "1A", sectionTitle: "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ", promptEn: "meat", audioEn: "meat", optionsVi: ["thịt", "mưa", "kính mắt"], answerVi: "thịt" },
          { id: "T6_RW4_A2", section: "1A", promptEn: "families", audioEn: "families", optionsVi: ["các gia đình", "những con mèo", "mặt trời"], answerVi: "các gia đình" },
          { id: "T6_RW4_A3", section: "1A", promptEn: "games", audioEn: "games", optionsVi: ["các trò chơi", "thịt", "kính mắt"], answerVi: "các trò chơi" },
          { id: "T6_RW4_A4", section: "1A", promptEn: "sun", audioEn: "sun", optionsVi: ["mưa", "ánh nắng / mặt trời", "những con vật"], answerVi: "ánh nắng / mặt trời" },
          { id: "T6_RW4_A5", section: "1A", promptEn: "cats", audioEn: "cats", optionsVi: ["những con mèo", "các gia đình", "các trò chơi"], answerVi: "những con mèo" },
          { id: "T6_RW4_B1", section: "1B", sectionTitle: "Phần 1B – Hiểu nghĩa từng câu đầy đủ (vẫn để trống phần cần điền)", promptEn: "They **like eating ___ and drinking water**.", audioEn: "They like eating food and drinking water.", optionsVi: ["Chúng thích ăn ... và uống nước.", "Chúng thích đi học mỗi ngày.", "Chúng không thích uống nước."], answerVi: "Chúng thích ăn ... và uống nước." },
          { id: "T6_RW4_B2", section: "1B", promptEn: "Many **___ have a dog**. Dogs can be good friends for people.", audioEn: "Many people have a dog. Dogs can be good friends.", optionsVi: ["Nhiều ... nuôi một chú chó. Chó là người bạn tốt của con người.", "Nhiều con cá nuôi một chú chó.", "Chó sống dưới đáy biển."], answerVi: "Nhiều ... nuôi một chú chó. Chó là người bạn tốt của con người." },
          { id: "T6_RW4_B3", section: "1B", promptEn: "Children **like playing ___ with them**.", audioEn: "Children like playing with them.", optionsVi: ["Trẻ em thích chơi ... cùng với chúng.", "Trẻ em thích ngủ cùng chúng.", "Trẻ em không thích chó."], answerVi: "Trẻ em thích chơi ... cùng với chúng." },
          { id: "T6_RW4_B4", section: "1B", promptEn: "Dogs **love sleeping in the ___**!", audioEn: "Dogs love sleeping outside!", optionsVi: ["Chó rất thích ngủ dưới ...!", "Chó thích ngủ trên mặt trăng!", "Chó không bao giờ ngủ."], answerVi: "Chó rất thích ngủ dưới ...!" },
          { id: "T6_RW4_B5", section: "1B", promptEn: "They **enjoy playing with ___**, too.", audioEn: "They enjoy playing with other pets too.", optionsVi: ["Chúng cũng thích chơi đùa cùng với ...", "Chúng thích ăn kính mắt.", "Chúng thích vẽ tranh."], answerVi: "Chúng cũng thích chơi đùa cùng với ..." }
        ],
        wordBank: [
          { word: "animals", image: "images/vocab/wb_t6_animals.png", isExample: true },
          { word: "sun", image: "images/vocab/wb_t6_sun.png" },
          { word: "families", image: "images/vocab/wb_t6_families.png" },
          { word: "rain", image: "images/vocab/wb_t6_rain.png" },
          { word: "cats", image: "images/vocab/wb_t6_cats.png" },
          { word: "meat", image: "images/vocab/wb_t6_meat.png" },
          { word: "glasses", image: "images/vocab/wb_t6_glasses.png" },
          { word: "games", image: "images/vocab/wb_t6_games.png" }
        ],
        passage: "Some dogs are very small <b>animals</b> but some dogs are really big. Many dogs are brown, black or white. They like eating <b>(1) _____</b> and drinking water. Many <b>(2) _____</b> have a dog. Dogs can be good friends for people. Children like playing <b>(3) _____</b> with them. Dogs love sleeping in the <b>(4) _____</b>! They enjoy playing with <b>(5) _____</b>, too.",
        questions: [
          { id: "ST6_RW4_1", type: "input", isWordBankInput: true, prompt: "Chỗ trống (1)", answer: "meat" },
          { id: "ST6_RW4_2", type: "input", isWordBankInput: true, prompt: "Chỗ trống (2)", answer: "families" },
          { id: "ST6_RW4_3", type: "input", isWordBankInput: true, prompt: "Chỗ trống (3)", answer: "games" },
          { id: "ST6_RW4_4", type: "input", isWordBankInput: true, prompt: "Chỗ trống (4)", answer: "sun" },
          { id: "ST6_RW4_5", type: "input", isWordBankInput: true, prompt: "Chỗ trống (5)", answer: "cats" }
        ]
      },
      {
        part: 5,
        title: "Part 5: Story Pictures – At the Farm (Write ONE-word answers)",
        instruction: "Bước 1: Hiểu nghĩa 5 câu hỏi tiếng Anh trước. Đạt ≥80% sẽ mở khóa 3 tranh câu chuyện để trả lời 1 từ!",
        storyImages: [
          { src: "images/scenes/succeed_t6_RW_p5_1.png", label: "Picture 1 (Tranh 1)" },
          { src: "images/scenes/succeed_t6_RW_p5_2.png", label: "Picture 2 (Tranh 2)" },
          { src: "images/scenes/succeed_t6_RW_p5_3.png", label: "Picture 3 (Tranh 3)" }
        ],
        step1Title: "🔒 Bước 1 / 2: Hiểu đúng nghĩa của từng câu hỏi (đạt ≥80% để mở khóa 3 tranh câu chuyện)",
        step1Prep: [
          { id: "T6_RW5_P1", promptEn: "How many children are there?", optionsVi: ["Có bao nhiêu bạn nhỏ?", "Các bạn nhỏ đang ở đâu?", "Các bạn nhỏ mặc áo màu gì?"], answerVi: "Có bao nhiêu bạn nhỏ?" },
          { id: "T6_RW5_P2", promptEn: "How many horses are there?", optionsVi: ["Con ngựa màu gì?", "Có bao nhiêu con ngựa?", "Con ngựa đang ăn gì?"], answerVi: "Có bao nhiêu con ngựa?" },
          { id: "T6_RW5_P3", promptEn: "Who's playing with the dog?", optionsVi: ["Ai đang chơi với chú chó?", "Chú chó đang ngủ ở đâu?", "Chú chó màu gì?"], answerVi: "Ai đang chơi với chú chó?" },
          { id: "T6_RW5_P4", promptEn: "What colour is the boy's T-shirt?", optionsVi: ["Cậu bé đang cầm gì?", "Áo thun của cậu bé màu gì?", "Cậu bé đang ngồi ở đâu?"], answerVi: "Áo thun của cậu bé màu gì?" },
          { id: "T6_RW5_P5", promptEn: "What's the girl with the brown hair holding?", optionsVi: ["Bạn gái tóc nâu đang cầm cái gì?", "Bạn gái tóc nâu đang ăn gì?", "Bạn gái tóc nâu đi giày màu gì?"], answerVi: "Bạn gái tóc nâu đang cầm cái gì?" }
        ],
        questions: [
          { id: "ST6_RW5_1", type: "input", prompt: "1. How many children are there? (Picture 1) → _____", answer: "3", altAnswers: ["three"] },
          { id: "ST6_RW5_2", type: "input", prompt: "2. How many horses are there? (Picture 2) → _____", answer: "2", altAnswers: ["two"] },
          { id: "ST6_RW5_3", type: "input", prompt: "3. Who's playing with the dog? (Picture 2) → the _____", answer: "boy" },
          { id: "ST6_RW5_4", type: "input", prompt: "4. What colour is the boy's T-shirt? (Picture 3) → _____", answer: "yellow" },
          { id: "ST6_RW5_5", type: "input", prompt: "5. What's the girl with the brown hair holding? (Picture 3) → a _____", answer: "camera" }
        ]
      }
    ]
  },

  speaking: {
    interactive: {
      sceneImage: "images/scenes/succeed_t6_S_scene.png",
      hotspots: {
        boy_kite: { x: 34, y: 52, r: 14, rh: 24, label: "boy flying a kite" },
        dog:      { x: 44, y: 83, r: 14, rh: 16, label: "dog" },
        cat:      { x: 94, y: 79, r: 10, rh: 16, label: "cat" },
        birds:    { x: 73, y: 24, r: 18, rh: 16, label: "birds" },
        girl:     { x: 18, y: 72, r: 14, rh: 24, label: "girl" },
        boy_balloons: { x: 71, y: 67, r: 14, rh: 24, label: "boy with balloons" }
      },
      pointHotspotKeys: ["boy_kite", "dog", "cat", "birds", "girl", "boy_balloons"],
      dropZones: {
        on_tree:               { x: 13, y: 33 },
        in_front_of_boy_kite:  { x: 36, y: 67 },
        between_robot_boy:     { x: 39, y: 57 }
      },
      part1Cards: [
        { id: "hat",        label: "hat",        image: "images/scenes/obj_t6_hat.png" },
        { id: "mouse",      label: "mouse",      image: "images/scenes/obj_t6_mouse.png" },
        { id: "camera",     label: "camera",     image: "images/scenes/obj_t6_camera.png" },
        { id: "snake",      label: "snake",      image: "images/scenes/obj_t6_snake.png" },
        { id: "bike",       label: "bike",       image: "images/scenes/obj_t6_bike.png" },
        { id: "bear",       label: "bear",       image: "images/scenes/obj_t6_bear.png" },
        { id: "helicopter", label: "helicopter", image: "images/scenes/obj_t6_helicopter.png" },
        { id: "lorry",      label: "lorry",      image: "images/scenes/obj_t6_lorry.png" }
      ],
      steps: [
        { id: "SP_INTRO", partLabel: "Mở đầu (Intro)", mode: "speak", examinerEn: "Hello. My name's Ms Smith. What's your name?", questionVi: "Xin chào. Tên cô là Ms Smith. Tên con là gì?", backupEn: "What's your name?", evalType: "open", topic: "name", sampleAnswer: "Hello! My name's Minh Anh." },
        { id: "SP_P1_INTRO", partLabel: "Part 1: Park Scene (Giới thiệu)", mode: "scene_intro", highlightKey: "boy_kite", examinerEn: "Look at this. This is a park. The children are playing. Here's a boy.", hintVi: "Quan sát công viên và cậu bé đang thả diều rồi bấm Tiếp tục." },
        { id: "SP_P1_DOG", partLabel: "Part 1: Chạm đồ vật trên tranh (1/2)", mode: "point_scene", targetKey: "dog", examinerEn: "Where's the dog?", questionVi: "Chú chó ở đâu?", backupEn: "Is this the dog?", hintVi: "Chạm trực tiếp vào chú chó màu trắng nâu đang chạy trên cỏ." },
        { id: "SP_P1_CAT", partLabel: "Part 1: Chạm đồ vật trên tranh (2/2)", mode: "point_scene", targetKey: "cat", examinerEn: "Where's the cat?", questionVi: "Chú mèo ở đâu?", backupEn: "Is this the cat?", hintVi: "Chạm trực tiếp vào chú mèo vằn cam ở phía dưới." },
        { id: "SP_P1_HAT", partLabel: "Part 1: Thẻ đồ vật 1/3 – Hat", mode: "pick_and_place", cardId: "hat", dropZoneKey: "on_tree", pickExaminerEn: "Now look at these. Which is the hat?", pickHintVi: "Tìm và chạm đúng thẻ chiếc mũ (hat) trong 8 thẻ.", placeExaminerEn: "I'm putting the hat next to the ball. Now you put the hat on the tree.", placeBackupEn: "Where's the tree? On the tree.", placeHintVi: "Kéo thả thẻ chiếc mũ đặt lên trên cái cây bên trái." },
        { id: "SP_P1_MOUSE", partLabel: "Part 1: Thẻ đồ vật 2/3 – Mouse", mode: "pick_and_place", cardId: "mouse", dropZoneKey: "in_front_of_boy_kite", pickExaminerEn: "Which is the mouse?", pickHintVi: "Tìm và chạm đúng thẻ con chuột (mouse) trong 8 thẻ.", placeExaminerEn: "Put the mouse in front of the boy flying a kite.", placeBackupEn: "Where's the boy flying a kite? In front of him.", placeHintVi: "Kéo thả thẻ con chuột đặt phía trước cậu bé đang thả diều." },
        { id: "SP_P1_CAMERA", partLabel: "Part 1: Thẻ đồ vật 3/3 – Camera", mode: "pick_and_place", cardId: "camera", dropZoneKey: "between_robot_boy", pickExaminerEn: "Which is the camera?", pickHintVi: "Tìm và chạm đúng thẻ máy ảnh (camera) trong 8 thẻ.", placeExaminerEn: "Put the camera between the robot and the boy flying a kite.", placeBackupEn: "Where are the robot and the boy? Between them.", placeHintVi: "Kéo thả thẻ máy ảnh đặt ở giữa con rô-bốt và cậu bé thả diều." },
        { id: "SP_P2_BIRDS_1", partLabel: "Part 2: Chi tiết tranh (Birds – Câu 1/3)", mode: "scene_speak", highlightKey: "birds", examinerEn: "Now, what are these?", questionVi: "Đây là những con gì?", backupEn: "Are these birds?", evalType: "fixed", keywords: ["bird", "birds"], sampleAnswer: "They're birds." },
        { id: "SP_P2_BIRDS_2", partLabel: "Part 2: Chi tiết tranh (Birds – Câu 2/3)", mode: "scene_speak", highlightKey: "birds", examinerEn: "What colour are they?", questionVi: "Chúng màu gì?", backupEn: "Are they blue?", evalType: "fixed", keywords: ["blue", "yellow"], sampleAnswer: "They're blue." },
        { id: "SP_P2_BIRDS_3", partLabel: "Part 2: Chi tiết tranh (Birds – Câu 3/3)", mode: "scene_speak", highlightKey: "birds", examinerEn: "How many birds are there?", questionVi: "Có bao nhiêu con chim?", backupEn: "Are there two? Three?", evalType: "fixed", keywords: ["three", "3"], sampleAnswer: "Three. / There are three birds." },
        { id: "SP_P2_GIRL", partLabel: "Part 2: Chi tiết tranh (Girl)", mode: "scene_speak", highlightKey: "girl", examinerEn: "What's the girl holding?", questionVi: "Bạn gái đang cầm cái gì?", backupEn: "Is she holding an apple?", evalType: "fixed", keywords: ["apple", "fruit"], sampleAnswer: "She's holding an apple." },
        { id: "SP_P2_BOY", partLabel: "Part 2: Chi tiết tranh (Boy with balloons)", mode: "scene_speak", highlightKey: "boy_balloons", examinerEn: "Tell me about this boy.", questionVi: "Hãy kể cho cô nghe về cậu bé bên phải cầm bóng bay.", backupEn: "What's he holding? What's he doing?", evalType: "describe", keywords: ["balloon", "balloons", "holding", "hold", "running", "run", "black", "hair", "shirt", "shorts", "happy", "smiling", "boy", "he is", "he's", "wearing"], sampleAnswer: "He's running. He's holding balloons." },
        { id: "SP_P3_SNAKE_1", partLabel: "Part 3.1: Object Card – Snake (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t6_snake.png", examinerEn: "What's this?", questionVi: "Đây là con gì?", backupEn: "Is it a snake?", evalType: "fixed", keywords: ["snake", "snakes"], sampleAnswer: "It's a snake." },
        { id: "SP_P3_SNAKE_2", partLabel: "Part 3.1: Object Card – Snake (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t6_snake.png", examinerEn: "Do you like snakes?", questionVi: "Con có thích rắn không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "No, I don't." },
        { id: "SP_P3_SNAKE_3", partLabel: "Part 3.1: Object Card – Snake (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t6_snake.png", examinerEn: "What colour is this snake?", questionVi: "Con rắn này màu gì?", backupEn: "Is this snake green?", evalType: "fixed", keywords: ["green", "yellow"], sampleAnswer: "It's green." },
        { id: "SP_P3_BIKE_1", partLabel: "Part 3.2: Object Card – Bike (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t6_bike.png", examinerEn: "What's this?", questionVi: "Đây là cái gì?", backupEn: "Is it a bike?", evalType: "fixed", keywords: ["bike", "bicycle"], sampleAnswer: "It's a bike." },
        { id: "SP_P3_BIKE_2", partLabel: "Part 3.2: Object Card – Bike (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t6_bike.png", examinerEn: "Do you have a bike?", questionVi: "Con có xe đạp không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do." },
        { id: "SP_P3_BIKE_3", partLabel: "Part 3.2: Object Card – Bike (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t6_bike.png", examinerEn: "What colour is your bike?", questionVi: "Xe đạp của con màu gì?", backupEn: "Is it blue or red?", evalType: "fixed", keywords: ["red", "blue", "green", "yellow", "pink", "black", "white", "orange", "purple"], sampleAnswer: "It's red / blue." },
        { id: "SP_P3_BEAR_1", partLabel: "Part 3.3: Object Card – Bear (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t6_bear.png", examinerEn: "What's this?", questionVi: "Đây là con gì?", backupEn: "Is this a bear?", evalType: "fixed", keywords: ["bear", "teddy"], sampleAnswer: "It's a bear." },
        { id: "SP_P3_BEAR_2", partLabel: "Part 3.3: Object Card – Bear (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t6_bear.png", examinerEn: "Do you like bears?", questionVi: "Con có thích gấu không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do." },
        { id: "SP_P3_BEAR_3", partLabel: "Part 3.3: Object Card – Bear (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t6_bear.png", examinerEn: "What's your favourite animal?", questionVi: "Con vật yêu thích nhất của con là gì?", backupEn: "Is it a dog or a cat?", evalType: "open", topic: "animal", sampleAnswer: "My favourite animal is a dog / cat." },
        { id: "SP_P3_HELI_1", partLabel: "Part 3.4: Object Card – Helicopter (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t6_helicopter.png", examinerEn: "What's this?", questionVi: "Đây là phương tiện gì?", backupEn: "Is this a helicopter?", evalType: "fixed", keywords: ["helicopter", "plane"], sampleAnswer: "It's a helicopter." },
        { id: "SP_P3_HELI_2", partLabel: "Part 3.4: Object Card – Helicopter (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t6_helicopter.png", examinerEn: "Do you like helicopters?", questionVi: "Con có thích máy bay trực thăng không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do." },
        { id: "SP_P3_HELI_3", partLabel: "Part 3.4: Object Card – Helicopter (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t6_helicopter.png", examinerEn: "How do you go to school?", questionVi: "Con đi học bằng phương tiện gì?", backupEn: "Do you go to school by car or by bus?", evalType: "open", topic: "name", sampleAnswer: "I go to school by car / motorbike / bus." },
        { id: "SP_P4_1", partLabel: "Part 4: Câu hỏi cá nhân (Câu 1/3)", mode: "speak", examinerEn: "Now, do you live in a house or a flat?", questionVi: "Con sống ở nhà riêng hay căn hộ chung cư?", backupEn: "Do you live in a house?", evalType: "open", topic: "place", sampleAnswer: "I live in a house / a flat." },
        { id: "SP_P4_2", partLabel: "Part 4: Câu hỏi cá nhân (Câu 2/3)", mode: "speak", examinerEn: "How many rooms are there in your house?", questionVi: "Nhà con có bao nhiêu phòng?", backupEn: "Are there five rooms in your house?", evalType: "open", topic: "name", sampleAnswer: "There are five rooms in my house." },
        { id: "SP_P4_3", partLabel: "Part 4: Câu hỏi cá nhân (Câu 3/3)", mode: "speak", examinerEn: "What's your favourite room?", questionVi: "Căn phòng yêu thích nhất của con là phòng nào?", backupEn: "Is it your bedroom?", evalType: "fixed", keywords: ["bedroom", "living", "kitchen", "dining", "bathroom", "garden", "room"], sampleAnswer: "My favourite room is my bedroom." },
        { id: "SP_CLOSING", partLabel: "Kết thúc Speaking", mode: "closing", examinerEn: "OK. Thank you. Goodbye.", sampleAnswer: "Thank you. Goodbye!" }
      ]
    },
    parts: []
  }
};

window.SUCCEED_TEST_7 = {
  id: "SUCCEED_T7",
  series: "Succeed in Starters (8 Practice Tests)",
  seriesKey: "succeed",
  name: "Succeed in Starters – Test 7 (Full MP3 + 2D chuẩn gốc)",
  subtitle: "Treehouse Friends • An Elephant • Beach Speaking (100% đúng sách & MP3 gốc)",
  badge: "⭐ Chuẩn MP3 gốc",

  listening: {
    parts: [
      {
        part: 1,
        title: "Part 1: Listen and draw lines (Treehouse Friends)",
        instruction: "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để nối tên 5 bạn nhỏ ở nhà cây!",
        audioUrl: "audio/succeed_t7_L_p1.mp3",
        sceneKey: "succeed_t7_L_p1",
        idPrefix: "ST7_L1",
        fallbackSpeech: "1. Alice has got a frog and wears a red dress. 2. Pat is reading a book wearing a yellow skirt and blue T-shirt. 3. Matt is under the tree wearing a hat with a skateboard. 4. May has long hair reading a red book. 5. Sam wears a blue shirt reading a blue book.",
        step1Clips: [
          { id: "ST7_L1_C1", start: 76.0, end: 94.0, scriptEn: "Who's that girl? She's got a **frog** and she's wearing a **red dress**. Oh, that's **Alice**.", optionsVi: ["Alice là bạn gái mặc váy đỏ có một con ếch", "Alice là bạn gái đọc sách màu đỏ", "Alice là bạn gái mặc váy vàng"], answerVi: "Alice là bạn gái mặc váy đỏ có một con ếch" },
          { id: "ST7_L1_C2", start: 94.0, end: 114.0, scriptEn: "Who's that girl reading a book? She's wearing a **yellow skirt and a blue T-shirt**. That's **Pat**.", optionsVi: ["Pat là bạn gái đang đọc sách mặc váy vàng áo xanh dương", "Pat là bạn gái có con ếch", "Pat là cậu bé cầm ván trượt"], answerVi: "Pat là bạn gái đang đọc sách mặc váy vàng áo xanh dương" },
          { id: "ST7_L1_C3", start: 114.0, end: 135.0, scriptEn: "Can you see the boy **under the tree** wearing a **hat**? His name's **Matt**. He likes **skateboarding**.", optionsVi: ["Matt là cậu bé đọc sách xanh dương", "Matt là cậu bé đội mũ đứng dưới cây có ván trượt", "Matt là cậu bé giơ tay bên trái"], answerVi: "Matt là cậu bé đội mũ đứng dưới cây có ván trượt" },
          { id: "ST7_L1_C4", start: 135.0, end: 153.0, scriptEn: "Who's the girl with **long hair**? She's **reading a red book**. That's my friend **May**.", optionsVi: ["May là bạn gái tóc dài đang đọc quyển sách đỏ", "May là bạn gái mặc váy đỏ trên nhà cây", "May là bạn gái mặc váy vàng"], answerVi: "May là bạn gái tóc dài đang đọc quyển sách đỏ" },
          { id: "ST7_L1_C5", start: 153.0, end: 174.0, scriptEn: "Who's that boy wearing a **blue shirt**? He's **reading a blue book**. That's **Sam**.", optionsVi: ["Sam là cậu bé trên nhà cây cầm chim đen", "Sam là cậu bé mặc áo xanh dương đang đọc quyển sách xanh dương", "Sam là cậu bé đội mũ tím"], answerVi: "Sam là cậu bé mặc áo xanh dương đang đọc quyển sách xanh dương" }
        ],
        questions: [
          { id: "ST7_L1_1", type: "svg_match", audioSegment: { start: 76.0, end: 94.0 }, prompt: "Câu 1: Nối tên vào bạn **số 1** (girl in red dress with a frog)", script: "That's **Alice**, wearing a **red dress** with a **frog**.", answer: "Alice" },
          { id: "ST7_L1_2", type: "svg_match", audioSegment: { start: 94.0, end: 114.0 }, prompt: "Câu 2: Nối tên vào bạn **số 2** (girl in yellow skirt & blue T-shirt)", script: "That's **Pat**, wearing a **yellow skirt**.", answer: "Pat" },
          { id: "ST7_L1_3", type: "svg_match", audioSegment: { start: 114.0, end: 135.0 }, prompt: "Câu 3: Nối tên vào bạn **số 3** (boy under tree with hat & skateboard)", script: "His name's **Matt**. He likes **skateboarding**.", answer: "Matt" },
          { id: "ST7_L1_4", type: "svg_match", audioSegment: { start: 135.0, end: 153.0 }, prompt: "Câu 4: Nối tên vào bạn **số 4** (girl with long hair reading a red book)", script: "That's **May**, reading a **red book**.", answer: "May" },
          { id: "ST7_L1_5", type: "svg_match", audioSegment: { start: 153.0, end: 174.0 }, prompt: "Câu 5: Nối tên vào bạn **số 5** (boy in blue shirt reading a blue book)", script: "That's **Sam**, reading a **blue book**.", answer: "Sam" }
        ]
      },
      {
        part: 2,
        title: "Part 2: Listen and write a name or a number (Tom & Anna)",
        instruction: "Bước 1: Nghe hiểu từng câu thoại về gia đình Tom và Anna. Qua Bước 1 sẽ mở khóa ô điền Tên / Số!",
        audioUrl: "audio/succeed_t7_L_p2.mp3",
        fallbackSpeech: "1. Four cats. 2. Lucy, L-U-C-Y. 3. Grace, G-R-A-C-E. 4. Fourteen years old. 5. Three brothers.",
        step1Clips: [
          { id: "ST7_L2_C1", start: 50.0, end: 62.0, scriptEn: "Have you got a cat? We've got **four** cats in my family.", optionsVi: ["Nhà Tom có 4 con mèo (four)", "Nhà Tom có 3 con mèo (three)", "Nhà Tom có 14 con mèo (fourteen)"], answerVi: "Nhà Tom có 4 con mèo (four)" },
          { id: "ST7_L2_C2", start: 71.0, end: 88.0, isNameSpelling: true, spellWord: "Lucy", scriptEn: "Her name's **Lucy**. **L-U-C-Y**.", optionsVi: ["Mèo của Anna tên là Grace (G-R-A-C-E)", "Mèo của Anna tên là Lucy (L-U-C-Y)", "Mèo của Anna tên là May (M-A-Y)"], answerVi: "Mèo của Anna tên là Lucy (L-U-C-Y)" },
          { id: "ST7_L2_C3", start: 101.0, end: 118.0, isNameSpelling: true, spellWord: "Grace", scriptEn: "Have you got a sister? Yes. What's her name? **Grace**. **G-R-A-C-E**.", optionsVi: ["Chị gái Tom tên là Lucy (L-U-C-Y)", "Chị gái Tom tên là Anna (A-N-N-A)", "Chị gái Tom tên là Grace (G-R-A-C-E)"], answerVi: "Chị gái Tom tên là Grace (G-R-A-C-E)" },
          { id: "ST7_L2_C4", start: 129.0, end: 139.0, scriptEn: "How old is Grace? She's **fourteen**.", optionsVi: ["Grace 4 tuổi (four)", "Grace 12 tuổi (twelve)", "Grace 14 tuổi (fourteen)"], answerVi: "Grace 14 tuổi (fourteen)" },
          { id: "ST7_L2_C5", start: 142.0, end: 162.0, scriptEn: "I haven't got a sister, but I've got **three** brothers.", optionsVi: ["Anna có 3 anh/em trai (three)", "Anna có 4 anh/em trai (four)", "Anna có 2 chị gái (two)"], answerVi: "Anna có 3 anh/em trai (three)" }
        ],
        questions: [
          { id: "ST7_L2_1", type: "input", audioSegment: { start: 50.0, end: 62.0 }, prompt: "1. How many **cats** has Tom's family got?", script: "We've got **four** cats.", answer: "4", altAnswers: ["four"] },
          { id: "ST7_L2_2", type: "input", isNameSpelling: true, spellWord: "Lucy", audioSegment: { start: 71.0, end: 88.0 }, prompt: "2. What is **Anna's cat's** name?", script: "Her name's **Lucy** (**L-U-C-Y**).", answer: "Lucy", altAnswers: ["lucy"] },
          { id: "ST7_L2_3", type: "input", isNameSpelling: true, spellWord: "Grace", audioSegment: { start: 101.0, end: 118.0 }, prompt: "3. What is **Tom's sister's** name?", script: "Her name's **Grace** (**G-R-A-C-E**).", answer: "Grace", altAnswers: ["grace"] },
          { id: "ST7_L2_4", type: "input", audioSegment: { start: 129.0, end: 139.0 }, prompt: "4. How old is **Grace**?", script: "She's **fourteen**.", answer: "14", altAnswers: ["fourteen"] },
          { id: "ST7_L2_5", type: "input", audioSegment: { start: 142.0, end: 162.0 }, prompt: "5. How many **brothers** has Anna got?", script: "I've got **three** brothers.", answer: "3", altAnswers: ["three"] }
        ]
      },
      {
        part: 3,
        title: "Part 3: Listen and tick (✓) A, B or C",
        instruction: "Bước 1: Nghe hiểu 5 đoạn hội thoại MP3 gốc. Qua Bước 1 sẽ mở khóa 3 thẻ hình A, B, C để bấm chọn trực tiếp!",
        audioUrl: "audio/succeed_t7_L_p3.mp3",
        fallbackSpeech: "1. The girl is having fish, chips and peas. 2. The duck is dirty. 3. Nick's T-shirt is on the sofa. 4. It's Ben's watch. 5. Anna can hold the ball.",
        step1Clips: [
          { id: "ST7_L3_C1", start: 52.0, end: 66.0, scriptEn: "It's **fish and chips**. Can I have some **peas**, too? Of course, you can.", optionsVi: ["Bữa tối là cá, khoai tây chiên và đậu Hà Lan", "Bữa tối chỉ có cá", "Bữa tối là bánh mì và trứng"], answerVi: "Bữa tối là cá, khoai tây chiên và đậu Hà Lan" },
          { id: "ST7_L3_C2", start: 76.0, end: 90.0, scriptEn: "I like the elephant and the mouse. I don't like the **duck**, because it's **dirty**.", optionsVi: ["Con voi bị bẩn (elephant)", "Con chuột bị bẩn (mouse)", "Con vịt bị bẩn (duck)"], answerVi: "Con vịt bị bẩn (duck)" },
          { id: "ST7_L3_C3", start: 98.0, end: 117.0, scriptEn: "I can't find my blue T-shirt. Isn't it in your cupboard? No. Here it is, **on the sofa**.", optionsVi: ["Áo thun ở dưới gầm giường (under the bed)", "Áo thun ở trong tủ (in the cupboard)", "Áo thun ở trên ghế sofa (on the sofa)"], answerVi: "Áo thun ở trên ghế sofa (on the sofa)" },
          { id: "ST7_L3_C4", start: 125.0, end: 143.0, scriptEn: "Is this your watch, Tom? No, not mine and not Alex's. It's **Ben's watch**.", optionsVi: ["Đồng hồ của Tom (Tom's watch)", "Đồng hồ của Ben (Ben's watch)", "Đồng hồ của Alex (Alex's watch)"], answerVi: "Đồng hồ của Ben (Ben's watch)" },
          { id: "ST7_L3_C5", start: 154.0, end: 169.0, scriptEn: "Can you kick the ball? No. Can you bounce it? No, I can't, but I can **hold it**!", optionsVi: ["Anna có thể ôm/giữ bóng (hold it)", "Anna có thể đá bóng (kick it)", "Anna có thể đập bóng (bounce it)"], answerVi: "Anna có thể ôm/giữ bóng (hold it)" }
        ],
        questions: [
          { id: "ST7_L3_1", audioSegment: { start: 45.0, end: 66.0 }, prompt: "1. What's the **girl** having for dinner today?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t7_L_p3_q1_A.png" }, { letter: "B", src: "images/scenes/succeed_t7_L_p3_q1_B.png" }, { letter: "C", src: "images/scenes/succeed_t7_L_p3_q1_C.png" }], options: ["A", "B", "C"], answer: "B", script: "It's **fish, chips and peas**." },
          { id: "ST7_L3_2", audioSegment: { start: 69.0, end: 90.0 }, prompt: "2. Which **animal** is dirty?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t7_L_p3_q2_A.png" }, { letter: "B", src: "images/scenes/succeed_t7_L_p3_q2_B.png" }, { letter: "C", src: "images/scenes/succeed_t7_L_p3_q2_C.png" }], options: ["A", "B", "C"], answer: "C", script: "The **duck** is dirty." },
          { id: "ST7_L3_3", audioSegment: { start: 92.0, end: 117.0 }, prompt: "3. Where's **Nick's T-shirt**?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t7_L_p3_q3_A.png" }, { letter: "B", src: "images/scenes/succeed_t7_L_p3_q3_B.png" }, { letter: "C", src: "images/scenes/succeed_t7_L_p3_q3_C.png" }], options: ["A", "B", "C"], answer: "B", script: "Here it is, **on the sofa**." },
          { id: "ST7_L3_4", audioSegment: { start: 120.0, end: 143.0 }, prompt: "4. Whose **watch** is this?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t7_L_p3_q4_A.png" }, { letter: "B", src: "images/scenes/succeed_t7_L_p3_q4_B.png" }, { letter: "C", src: "images/scenes/succeed_t7_L_p3_q4_C.png" }], options: ["A", "B", "C"], answer: "A", script: "It's **Ben's watch**." },
          { id: "ST7_L3_5", audioSegment: { start: 147.0, end: 169.0 }, prompt: "5. What can **Anna** do?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t7_L_p3_q5_A.png" }, { letter: "B", src: "images/scenes/succeed_t7_L_p3_q5_B.png" }, { letter: "C", src: "images/scenes/succeed_t7_L_p3_q5_C.png" }], options: ["A", "B", "C"], answer: "B", script: "I can **hold it**!" }
        ]
      },
      {
        part: 4,
        title: "Part 4: Listen and colour the toy cars (Tô màu 5 chiếc ô tô đồ chơi)",
        instruction: "Bước 1: Nghe hiểu vị trí & màu sắc 5 chiếc ô tô đồ chơi từ MP3 gốc. Qua Bước 1 sẽ mở khóa tranh tô màu!",
        audioUrl: "audio/succeed_t7_L_p4.mp3",
        sceneKey: "succeed_t7_L_p4",
        idPrefix: "ST7_L4",
        fallbackSpeech: "1. Colour the big toy car in front of the armchair green. 2. Colour the toy car next to the toy lorry orange. 3. Colour the toy car the boy is holding brown. 4. Colour the toy car in front of the box purple. 5. Colour the toy car in the box with the doll red.",
        step1Clips: [
          { id: "ST7_L4_C1", start: 47.0, end: 67.0, scriptEn: "Look at that big toy car **in front of the armchair**. Colour it **green**.", optionsVi: ["Tô màu XANH LÁ (green) ô tô lớn trước ghế bành", "Tô màu CAM (orange) ô tô lớn trước ghế bành", "Tô màu NÂU (brown) ô tô cậu bé cầm"], answerVi: "Tô màu XANH LÁ (green) ô tô lớn trước ghế bành" },
          { id: "ST7_L4_C2", start: 83.0, end: 99.0, scriptEn: "Can you see the toy car **next to the toy lorry**? Colour it **orange**.", optionsVi: ["Tô màu TÍM (purple) ô tô cạnh xe tải đồ chơi", "Tô màu CAM (orange) ô tô cạnh xe tải đồ chơi", "Tô màu ĐỎ (red) ô tô trong hộp"], answerVi: "Tô màu CAM (orange) ô tô cạnh xe tải đồ chơi" },
          { id: "ST7_L4_C3", start: 115.0, end: 135.0, scriptEn: "What's the boy holding? He's holding a toy car. Colour this toy car **brown**.", optionsVi: ["Tô màu NÂU (brown) ô tô trên tay cậu bé", "Tô màu XANH LÁ (green) ô tô trên tay cậu bé", "Tô màu TÍM (purple) ô tô trên tay cậu bé"], answerVi: "Tô màu NÂU (brown) ô tô trên tay cậu bé" },
          { id: "ST7_L4_C4", start: 146.0, end: 165.0, scriptEn: "Look at the toy car **in front of the box**. Let's colour it **purple**.", optionsVi: ["Tô màu ĐỎ (red) ô tô trước cái hộp", "Tô màu TÍM (purple) ô tô phía trước cái hộp", "Tô màu CAM (orange) ô tô trước cái hộp"], answerVi: "Tô màu TÍM (purple) ô tô phía trước cái hộp" },
          { id: "ST7_L4_C5", start: 175.0, end: 200.0, scriptEn: "I can see a toy car **in the box with the doll**. Can I do it **red**? OK, colour it **red** then.", optionsVi: ["Tô màu VÀNG (yellow) ô tô trong hộp cùng búp bê", "Tô màu ĐỎ (red) ô tô trong hộp cùng búp bê", "Tô màu NÂU (brown) ô tô trong hộp"], answerVi: "Tô màu ĐỎ (red) ô tô trong hộp cùng búp bê" }
        ],
        questions: [
          { id: "ST7_L4_1", type: "svg_colour", audioSegment: { start: 47.0, end: 67.0 }, prompt: "Câu 1: Tô màu ô tô **số 1** (in front of the armchair)", script: "Colour the big toy car **in front of the armchair** **green**.", answer: "green" },
          { id: "ST7_L4_2", type: "svg_colour", audioSegment: { start: 83.0, end: 99.0 }, prompt: "Câu 2: Tô màu ô tô **số 2** (next to the toy lorry)", script: "Colour the toy car **next to the toy lorry** **orange**.", answer: "orange" },
          { id: "ST7_L4_3", type: "svg_colour", audioSegment: { start: 115.0, end: 135.0 }, prompt: "Câu 3: Tô màu ô tô **số 3** (in the boy's hand)", script: "Colour the toy car the boy is **holding** **brown**.", answer: "brown" },
          { id: "ST7_L4_4", type: "svg_colour", audioSegment: { start: 146.0, end: 165.0 }, prompt: "Câu 4: Tô màu ô tô **số 4** (in front of the box)", script: "Colour the toy car **in front of the box** **purple**.", answer: "purple" },
          { id: "ST7_L4_5", type: "svg_colour", audioSegment: { start: 175.0, end: 200.0 }, prompt: "Câu 5: Tô màu ô tô **số 5** (in the box with the doll)", script: "Colour the toy car **in the box with the doll** **red**.", answer: "red" }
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
          { id: "ST7_RW1_1", type: "tickcross", image: "images/scenes/succeed_t7_RW_p1_1.png", prompt: "1. This is a helicopter.", answer: "cross" },
          { id: "ST7_RW1_2", type: "tickcross", image: "images/scenes/succeed_t7_RW_p1_2.png", prompt: "2. These are pineapples.", answer: "cross" },
          { id: "ST7_RW1_3", type: "tickcross", image: "images/scenes/succeed_t7_RW_p1_3.png", prompt: "3. This is a giraffe.", answer: "tick" },
          { id: "ST7_RW1_4", type: "tickcross", image: "images/scenes/succeed_t7_RW_p1_4.png", prompt: "4. This is a hippo.", answer: "tick" },
          { id: "ST7_RW1_5", type: "tickcross", image: "images/scenes/succeed_t7_RW_p1_5.png", prompt: "5. These are goats.", answer: "cross" }
        ]
      },
      {
        part: 2,
        title: "Part 2: Look and read. Write YES or NO (Sunny Beach)",
        instruction: "Bước 1: Hiểu nghĩa 5 câu nhận định trước (ẩn tranh). Đạt ≥80% sẽ mở khóa Bước 2 để nhìn tranh chọn YES / NO!",
        sceneImage: "images/scenes/succeed_t7_RW_p2.png",
        step1Title: "🔒 Bước 1 / 2: Hiểu đúng nghĩa từng câu nhận định (đạt ≥80% để mở khóa tranh bãi biển)",
        step2ButtonText: "🔓 Tiếp tục → Mở khóa Bước 2: Nhìn tranh chọn YES/NO",
        step1Prep: [
          { id: "T7_RW2_P1", promptEn: "There are three trees on the beach.", audioEn: "There are three trees on the beach.", optionsVi: ["Có ba cái cây trên bãi biển.", "Có hai cái ô trên bãi biển.", "Có ba con thuyền ngoài biển."], answerVi: "Có ba cái cây trên bãi biển." },
          { id: "T7_RW2_P2", promptEn: "A cat is running.", audioEn: "A cat is running.", optionsVi: ["Một chú mèo đang ngủ.", "Một chú mèo đang chạy.", "Một chú chó đang bơi."], answerVi: "Một chú mèo đang chạy." },
          { id: "T7_RW2_P3", promptEn: "A girl is holding a ball.", audioEn: "A girl is holding a ball.", optionsVi: ["Một bạn gái đang cầm một quả bóng.", "Một bạn gái đang ăn kem.", "Một bạn trai đang cầm bóng."], answerVi: "Một bạn gái đang cầm một quả bóng." },
          { id: "T7_RW2_P4", promptEn: "Two boys are sitting on the sand.", audioEn: "Two boys are sitting on the sand.", optionsVi: ["Hai bạn trai đang bơi.", "Hai bạn trai đang ngồi trên cát.", "Hai người phụ nữ đang nằm trên cát."], answerVi: "Hai bạn trai đang ngồi trên cát." },
          { id: "T7_RW2_P5", promptEn: "A boy and a girl are swimming.", audioEn: "A boy and a girl are swimming.", optionsVi: ["Một bạn trai và một bạn gái đang bơi.", "Một bạn trai đang lái thuyền.", "Hai bạn gái đang chơi cát."], answerVi: "Một bạn trai và một bạn gái đang bơi." }
        ],
        questions: [
          { id: "ST7_RW2_1", type: "yesno", prompt: "1. There are three trees on the beach.", answer: "no" },
          { id: "ST7_RW2_2", type: "yesno", prompt: "2. A cat is running.", answer: "no" },
          { id: "ST7_RW2_3", type: "yesno", prompt: "3. A girl is holding a ball.", answer: "yes" },
          { id: "ST7_RW2_4", type: "yesno", prompt: "4. Two boys are sitting on the sand.", answer: "no" },
          { id: "ST7_RW2_5", type: "yesno", prompt: "5. A boy and a girl are swimming.", answer: "yes" }
        ]
      },
      {
        part: 3,
        title: "Part 3: Spelling – Face & Body (Look at the pictures and write)",
        instruction: "Nhìn tranh bộ phận cơ thể và gõ đúng từ tiếng Anh.",
        questions: [
          { id: "ST7_RW3_1", type: "input", image: "images/scenes/succeed_t7_RW_p3_1.png", prompt: "1. (a, m, r)", answer: "arm" },
          { id: "ST7_RW3_2", type: "input", image: "images/scenes/succeed_t7_RW_p3_2.png", prompt: "2. (a, d, n, h)", answer: "hand" },
          { id: "ST7_RW3_3", type: "input", image: "images/scenes/succeed_t7_RW_p3_3.png", prompt: "3. (a, r, e)", answer: "ear" },
          { id: "ST7_RW3_4", type: "input", image: "images/scenes/succeed_t7_RW_p3_4.png", prompt: "4. (y, e, e)", answer: "eye" },
          { id: "ST7_RW3_5", type: "input", image: "images/scenes/succeed_t7_RW_p3_5.png", prompt: "5. (d, o, y, b)", answer: "body" }
        ]
      },
      {
        part: 4,
        title: "Part 4: Read this. Choose a word from the box (An Elephant)",
        instruction: "Bước 1: Hoàn thành Phần 1A (kho từ) + Phần 1B (hiểu nghĩa từng câu đầy đủ). Đạt ≥80% sẽ mở khóa Bước 2 để gõ trực tiếp vào đoạn văn!",
        sceneImage: "images/scenes/succeed_t7_RW_p4.png",
        step1Title: "🔒 Bước 1 / 2: Phần 1A (Kho từ) + Phần 1B (Hiểu nghĩa từng câu đầy đủ) — Đạt ≥80% để mở khóa Bước 2",
        step2ButtonText: "🔓 Tiếp tục → Mở khóa Bước 2: Nhìn Kho từ & Gõ vào đoạn văn",
        step1Prep: [
          { id: "T7_RW4_A1", section: "1A", sectionTitle: "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ", promptEn: "ears", audioEn: "ears", optionsVi: ["đôi tai", "cái đuôi", "công viên"], answerVi: "đôi tai" },
          { id: "T7_RW4_A2", section: "1A", promptEn: "legs", audioEn: "legs", optionsVi: ["thịt", "đôi chân", "giáo viên"], answerVi: "đôi chân" },
          { id: "T7_RW4_A3", section: "1A", promptEn: "tail", audioEn: "tail", optionsVi: ["cái đuôi", "con người", "đôi tai"], answerVi: "cái đuôi" },
          { id: "T7_RW4_A4", section: "1A", promptEn: "meat", audioEn: "meat", optionsVi: ["thịt", "đôi chân", "công viên"], answerVi: "thịt" },
          { id: "T7_RW4_A5", section: "1A", promptEn: "people", audioEn: "people", optionsVi: ["con người / mọi người", "cái đuôi", "động vật"], answerVi: "con người / mọi người" },
          { id: "T7_RW4_B1", section: "1B", sectionTitle: "Phần 1B – Hiểu nghĩa từng câu đầy đủ (vẫn để trống phần cần điền)", promptEn: "They have a big body, a long nose and **two big ___**.", audioEn: "They have a big body, a long nose and two big parts.", optionsVi: ["Chúng có thân hình to, chiếc mũi dài và hai ... to.", "Chúng có đôi cánh rất nhỏ.", "Chúng sống ở dưới biển."], answerVi: "Chúng có thân hình to, chiếc mũi dài và hai ... to." },
          { id: "T7_RW4_B2", section: "1B", promptEn: "They **have four ___** and a ___.", audioEn: "They have four of these.", optionsVi: ["Chúng có bốn ... và một ...", "Chúng có bốn cái đầu.", "Chúng không có chân."], answerVi: "Chúng có bốn ... và một ..." },
          { id: "T7_RW4_B3", section: "1B", promptEn: "They eat a lot of food **but they don't eat ___**.", audioEn: "They eat a lot of food but they don't eat this.", optionsVi: ["Chúng ăn rất nhiều đồ ăn nhưng không ăn ...", "Chúng chỉ thích ăn kem.", "Chúng không bao giờ uống nước."], answerVi: "Chúng ăn rất nhiều đồ ăn nhưng không ăn ..." },
          { id: "T7_RW4_B4", section: "1B", promptEn: "**___ can ride them**.", audioEn: "They can ride elephants.", optionsVi: ["... có thể cưỡi chúng.", "... có thể bay trên trời.", "Voi có thể đi xe đạp."], answerVi: "... có thể cưỡi chúng." },
          { id: "T7_RW4_B5", section: "1B", promptEn: "Elephants like playing games and you can **see many elephants in the zoo**.", audioEn: "Elephants like playing games and you can see many elephants in the zoo.", optionsVi: ["Voi thích chơi trò chơi và bạn có thể thấy nhiều voi ở sở thú.", "Voi sống trong phòng khách.", "Voi rất sợ nước."], answerVi: "Voi thích chơi trò chơi và bạn có thể thấy nhiều voi ở sở thú." }
        ],
        wordBank: [
          { word: "animal", image: "images/vocab/wb_t7_animal.png", isExample: true },
          { word: "people", image: "images/vocab/wb_t7_people.png" },
          { word: "meat", image: "images/vocab/wb_t7_meat.png" },
          { word: "legs", image: "images/vocab/wb_t7_legs.png" },
          { word: "tail", image: "images/vocab/wb_t7_tail.png" },
          { word: "park", image: "images/vocab/wb_t7_park.png" },
          { word: "ears", image: "images/vocab/wb_t7_ears.png" },
          { word: "teacher", image: "images/vocab/wb_t7_teacher.png" }
        ],
        passage: "An elephant is a big <b>animal</b>. Elephants don't live in the sea. They are grey and they have a big body, a long nose and two big <b>(1) _____</b>. They have four <b>(2) _____</b> and a <b>(3) _____</b>. They eat a lot of food but they don't eat <b>(4) _____</b>. They drink a lot of water, too. <b>(5) _____</b> can ride them. Elephants like playing games and you can see many elephants in the zoo.",
        questions: [
          { id: "ST7_RW4_1", type: "input", isWordBankInput: true, prompt: "Chỗ trống (1)", answer: "ears" },
          { id: "ST7_RW4_2", type: "input", isWordBankInput: true, prompt: "Chỗ trống (2)", answer: "legs" },
          { id: "ST7_RW4_3", type: "input", isWordBankInput: true, prompt: "Chỗ trống (3)", answer: "tail" },
          { id: "ST7_RW4_4", type: "input", isWordBankInput: true, prompt: "Chỗ trống (4)", answer: "meat" },
          { id: "ST7_RW4_5", type: "input", isWordBankInput: true, prompt: "Chỗ trống (5)", answer: "people" }
        ]
      },
      {
        part: 5,
        title: "Part 5: Story Pictures – In the Classroom (Write ONE-word answers)",
        instruction: "Bước 1: Hiểu nghĩa 5 câu hỏi tiếng Anh trước. Đạt ≥80% sẽ mở khóa 3 tranh câu chuyện để trả lời 1 từ!",
        storyImages: [
          { src: "images/scenes/succeed_t7_RW_p5_1.png", label: "Picture 1 (Tranh 1)" },
          { src: "images/scenes/succeed_t7_RW_p5_2.png", label: "Picture 2 (Tranh 2)" },
          { src: "images/scenes/succeed_t7_RW_p5_3.png", label: "Picture 3 (Tranh 3)" }
        ],
        step1Title: "🔒 Bước 1 / 2: Hiểu đúng nghĩa của từng câu hỏi (đạt ≥80% để mở khóa 3 tranh câu chuyện)",
        step1Prep: [
          { id: "T7_RW5_P1", promptEn: "What are the girls doing?", optionsVi: ["Các bạn gái đang làm gì?", "Các bạn gái mặc áo màu gì?", "Có mấy bạn gái?"], answerVi: "Các bạn gái đang làm gì?" },
          { id: "T7_RW5_P2", promptEn: "How many words are there on the board?", optionsVi: ["Cái bảng màu gì?", "Có bao nhiêu từ trên bảng?", "Ai đang viết lên bảng?"], answerVi: "Có bao nhiêu từ trên bảng?" },
          { id: "T7_RW5_P3", promptEn: "What's the teacher doing?", optionsVi: ["Cô giáo đang ở đâu?", "Cô giáo đang làm gì?", "Cô giáo mặc váy màu gì?"], answerVi: "Cô giáo đang làm gì?" },
          { id: "T7_RW5_P4", promptEn: "Where's the clock?", optionsVi: ["Chiếc đồng hồ đang ở đâu?", "Chiếc đồng hồ màu gì?", "Có mấy cái đồng hồ?"], answerVi: "Chiếc đồng hồ đang ở đâu?" },
          { id: "T7_RW5_P5", promptEn: "What's the girl drawing on the board?", optionsVi: ["Bạn gái đang vẽ cái gì lên bảng?", "Bạn gái tóc màu gì?", "Bạn gái đang cầm gì?"], answerVi: "Bạn gái đang vẽ cái gì lên bảng?" }
        ],
        questions: [
          { id: "ST7_RW5_1", type: "input", prompt: "1. What are the girls doing? (Picture 1) → _____", answer: "writing" },
          { id: "ST7_RW5_2", type: "input", prompt: "2. How many words are there on the board? (Picture 2) → _____", answer: "3", altAnswers: ["three"] },
          { id: "ST7_RW5_3", type: "input", prompt: "3. What's the teacher doing? (Picture 2) → sitting and _____", answer: "smiling", altAnswers: ["talking"] },
          { id: "ST7_RW5_4", type: "input", prompt: "4. Where's the clock? (Picture 3) → on the _____", answer: "wall" },
          { id: "ST7_RW5_5", type: "input", prompt: "5. What's the girl drawing on the board? (Picture 3) → a _____", answer: "house" }
        ]
      }
    ]
  },

  speaking: {
    interactive: {
      sceneImage: "images/scenes/succeed_t7_S_scene.png",
      hotspots: {
        sun:        { x: 75, y: 16, r: 12, rh: 16, label: "sun" },
        shell:      { x: 67, y: 92, r: 10, rh: 12, label: "shell" },
        lorry:      { x: 79, y: 86, r: 16, rh: 16, label: "lorry" },
        birds:      { x: 40, y: 26, r: 16, rh: 16, label: "birds" },
        man_sea:    { x: 85, y: 57, r: 14, rh: 14, label: "man in the sea" },
        woman_chair:{ x: 63, y: 56, r: 18, rh: 28, label: "woman on the chair" }
      },
      pointHotspotKeys: ["sun", "shell", "lorry", "birds", "man_sea", "woman_chair"],
      dropZones: {
        under_hat:           { x: 92, y: 92 },
        in_front_of_woman:   { x: 26, y: 62 },
        between_dresses:     { x: 38, y: 86 }
      },
      part1Cards: [
        { id: "football", label: "football", image: "images/scenes/obj_t7_football.png" },
        { id: "camera",   label: "camera",   image: "images/scenes/obj_t7_camera.png" },
        { id: "glasses",  label: "glasses",  image: "images/scenes/obj_t7_glasses.png" },
        { id: "photo",    label: "photo",    image: "images/scenes/obj_t7_photo.png" },
        { id: "kite",     label: "kite",     image: "images/scenes/obj_t7_kite.png" },
        { id: "trousers", label: "trousers", image: "images/scenes/obj_t7_trousers.png" },
        { id: "shoes",    label: "shoes",    image: "images/scenes/obj_t7_shoes.png" },
        { id: "radio",    label: "radio",    image: "images/scenes/obj_t7_radio.png" }
      ],
      steps: [
        { id: "SP_INTRO", partLabel: "Mở đầu (Intro)", mode: "speak", examinerEn: "Hello. My name's Ms Smith. What's your name?", questionVi: "Xin chào. Tên cô là Ms Smith. Tên con là gì?", backupEn: "What's your name?", evalType: "open", topic: "name", sampleAnswer: "Hello! My name's Minh Anh." },
        { id: "SP_P1_INTRO", partLabel: "Part 1: Beach Scene (Giới thiệu)", mode: "scene_intro", highlightKey: "sun", examinerEn: "Look at this. This is a beach. It's a sunny day. Here's the sun.", hintVi: "Quan sát bãi biển và ông mặt trời (sun) rồi bấm Tiếp tục." },
        { id: "SP_P1_SHELL", partLabel: "Part 1: Chạm đồ vật trên tranh (1/2)", mode: "point_scene", targetKey: "shell", examinerEn: "Where's the shell?", questionVi: "Chiếc vỏ sò ở đâu?", backupEn: "Is this the shell?", hintVi: "Chạm trực tiếp vào chiếc vỏ sò ở góc phải dưới." },
        { id: "SP_P1_LORRY", partLabel: "Part 1: Chạm đồ vật trên tranh (2/2)", mode: "point_scene", targetKey: "lorry", examinerEn: "Where's the lorry?", questionVi: "Chiếc xe tải đồ chơi ở đâu?", backupEn: "Is this the lorry?", hintVi: "Chạm trực tiếp vào chiếc xe tải chở cát ở góc phải dưới." },
        { id: "SP_P1_FOOTBALL", partLabel: "Part 1: Thẻ đồ vật 1/3 – Football", mode: "pick_and_place", cardId: "football", dropZoneKey: "under_hat", pickExaminerEn: "Now look at these. Which is the football?", pickHintVi: "Tìm và chạm đúng thẻ quả bóng đá (football) trong 8 thẻ.", placeExaminerEn: "I'm putting the football on the lorry. Now you put the football under the hat.", placeBackupEn: "Where's the hat? Under the hat.", placeHintVi: "Kéo thả thẻ quả bóng đá đặt dưới chiếc mũ bên trái." },
        { id: "SP_P1_CAMERA", partLabel: "Part 1: Thẻ đồ vật 2/3 – Camera", mode: "pick_and_place", cardId: "camera", dropZoneKey: "in_front_of_woman", pickExaminerEn: "Which is the camera?", pickHintVi: "Tìm và chạm đúng thẻ máy ảnh (camera) trong 8 thẻ.", placeExaminerEn: "Put the camera in front of the old woman.", placeBackupEn: "Where's the old woman? In front of her.", placeHintVi: "Kéo thả thẻ máy ảnh đặt phía trước người phụ nữ lớn tuổi (bên trái)." },
        { id: "SP_P1_GLASSES", partLabel: "Part 1: Thẻ đồ vật 3/3 – Glasses", mode: "pick_and_place", cardId: "glasses", dropZoneKey: "between_dresses", pickExaminerEn: "Which are the glasses?", pickHintVi: "Tìm và chạm đúng thẻ cặp kính (glasses) trong 8 thẻ.", placeExaminerEn: "Put the glasses between the two dresses.", placeBackupEn: "Where are the two dresses? Between them.", placeHintVi: "Kéo thả thẻ cặp kính đặt giữa hai chiếc váy (xanh & hồng) dưới cát." },
        { id: "SP_P2_BIRDS_1", partLabel: "Part 2: Chi tiết tranh (Birds – Câu 1/3)", mode: "scene_speak", highlightKey: "birds", examinerEn: "Now, what are these?", questionVi: "Đây là những con gì?", backupEn: "Are these birds?", evalType: "fixed", keywords: ["bird", "birds"], sampleAnswer: "They're birds." },
        { id: "SP_P2_BIRDS_2", partLabel: "Part 2: Chi tiết tranh (Birds – Câu 2/3)", mode: "scene_speak", highlightKey: "birds", examinerEn: "What colour are they?", questionVi: "Chúng màu gì?", backupEn: "Are they blue?", evalType: "fixed", keywords: ["blue", "yellow"], sampleAnswer: "They're blue." },
        { id: "SP_P2_BIRDS_3", partLabel: "Part 2: Chi tiết tranh (Birds – Câu 3/3)", mode: "scene_speak", highlightKey: "birds", examinerEn: "How many birds are there?", questionVi: "Có bao nhiêu con chim?", backupEn: "Are there two? Three?", evalType: "fixed", keywords: ["two", "2"], sampleAnswer: "Two. / There are two birds." },
        { id: "SP_P2_MAN", partLabel: "Part 2: Chi tiết tranh (Man in the sea)", mode: "scene_speak", highlightKey: "man_sea", examinerEn: "What's the man doing?", questionVi: "Người đàn ông dưới biển đang làm gì?", backupEn: "Is he swimming?", evalType: "fixed", keywords: ["swim", "swimming"], sampleAnswer: "He's swimming." },
        { id: "SP_P2_WOMAN", partLabel: "Part 2: Chi tiết tranh (Woman on chair)", mode: "scene_speak", highlightKey: "woman_chair", examinerEn: "Tell me about this woman.", questionVi: "Hãy kể cho cô nghe về người phụ nữ nằm ghế giữa bãi biển.", backupEn: "What's she holding? What colour is her hair?", evalType: "describe", keywords: ["chair", "sitting", "lying", "blonde", "yellow", "hair", "drink", "glass", "holding", "smiling", "happy", "woman", "she is", "she's", "wearing"], sampleAnswer: "She's sitting on a chair. She's holding a drink." },
        { id: "SP_P3_PHOTO_1", partLabel: "Part 3.1: Object Card – Photo (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t7_photo.png", examinerEn: "What's this?", questionVi: "Đây là cái gì?", backupEn: "Is this a photo?", evalType: "fixed", keywords: ["photo", "picture", "family"], sampleAnswer: "It's a photo." },
        { id: "SP_P3_PHOTO_2", partLabel: "Part 3.1: Object Card – Photo (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t7_photo.png", examinerEn: "Do you have a big family?", questionVi: "Gia đình con có đông người không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do. / No, I don't." },
        { id: "SP_P3_PHOTO_3", partLabel: "Part 3.1: Object Card – Photo (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t7_photo.png", examinerEn: "Who do you live with?", questionVi: "Con sống cùng với những ai?", backupEn: "Do you live with your mum and dad?", evalType: "open", topic: "people", sampleAnswer: "I live with my mum, dad and sister." },
        { id: "SP_P3_KITE_1", partLabel: "Part 3.2: Object Card – Kite (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t7_kite.png", examinerEn: "What's this?", questionVi: "Đây là cái gì?", backupEn: "Is it a kite?", evalType: "fixed", keywords: ["kite", "kites"], sampleAnswer: "It's a kite." },
        { id: "SP_P3_KITE_2", partLabel: "Part 3.2: Object Card – Kite (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t7_kite.png", examinerEn: "Can you fly a kite?", questionVi: "Con có biết thả diều không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I can." },
        { id: "SP_P3_KITE_3", partLabel: "Part 3.2: Object Card – Kite (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t7_kite.png", examinerEn: "Where do you fly a kite?", questionVi: "Con thường thả diều ở đâu?", backupEn: "Do you fly a kite in the park?", evalType: "fixed", keywords: ["park", "beach", "garden", "field", "outside"], sampleAnswer: "In the park." },
        { id: "SP_P3_TROU_1", partLabel: "Part 3.3: Object Card – Trousers (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t7_trousers.png", examinerEn: "What are these?", questionVi: "Đây là cái gì?", backupEn: "Are these trousers?", evalType: "fixed", keywords: ["trousers", "pants", "jeans"], sampleAnswer: "They're trousers." },
        { id: "SP_P3_TROU_2", partLabel: "Part 3.3: Object Card – Trousers (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t7_trousers.png", examinerEn: "Are you wearing trousers today?", questionVi: "Hôm nay con có mặc quần dài không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I am." },
        { id: "SP_P3_TROU_3", partLabel: "Part 3.3: Object Card – Trousers (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t7_trousers.png", examinerEn: "What's your favourite colour?", questionVi: "Màu sắc yêu thích nhất của con là gì?", backupEn: "Is it blue or red?", evalType: "fixed", keywords: ["blue", "red", "green", "yellow", "pink", "purple", "orange", "black", "white", "brown"], sampleAnswer: "My favourite colour is blue." },
        { id: "SP_P3_RADIO_1", partLabel: "Part 3.4: Object Card – Radio (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t7_radio.png", examinerEn: "What's this?", questionVi: "Đây là cái gì?", backupEn: "Is this a radio?", evalType: "fixed", keywords: ["radio"], sampleAnswer: "It's a radio." },
        { id: "SP_P3_RADIO_2", partLabel: "Part 3.4: Object Card – Radio (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t7_radio.png", examinerEn: "Do you like listening to music?", questionVi: "Con có thích nghe nhạc không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do." },
        { id: "SP_P3_RADIO_3", partLabel: "Part 3.4: Object Card – Radio (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t7_radio.png", examinerEn: "Can you play the piano?", questionVi: "Con có biết chơi đàn piano không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "No, I can't." },
        { id: "SP_P4_1", partLabel: "Part 4: Câu hỏi cá nhân (Câu 1/3)", mode: "speak", examinerEn: "Now, what's the name of your school?", questionVi: "Tên trường học của con là gì?", backupEn: "Is your school big?", evalType: "open", topic: "name", sampleAnswer: "My school is ... Primary School." },
        { id: "SP_P4_2", partLabel: "Part 4: Câu hỏi cá nhân (Câu 2/3)", mode: "speak", examinerEn: "Who is your best friend?", questionVi: "Bạn thân nhất của con là ai?", backupEn: "What's your friend's name?", evalType: "open", topic: "name", sampleAnswer: "My best friend is Minh." },
        { id: "SP_P4_3", partLabel: "Part 4: Câu hỏi cá nhân (Câu 3/3)", mode: "speak", examinerEn: "What do you do with your friends?", questionVi: "Con thường làm gì cùng các bạn?", backupEn: "Do you play games?", evalType: "open", topic: "sport", sampleAnswer: "We play football and games." },
        { id: "SP_CLOSING", partLabel: "Kết thúc Speaking", mode: "closing", examinerEn: "OK. Thank you. Goodbye.", sampleAnswer: "Thank you. Goodbye!" }
      ]
    },
    parts: []
  }
};

window.SUCCEED_TEST_8 = {
  id: "SUCCEED_T8",
  series: "Succeed in Starters (8 Practice Tests)",
  seriesKey: "succeed",
  name: "Succeed in Starters – Test 8 (Full MP3 + 2D chuẩn gốc)",
  subtitle: "Playground Friends • A Zoo • Kitchen Baking Speaking (100% đúng sách & MP3 gốc)",
  badge: "⭐ Chuẩn MP3 gốc",

  listening: {
    parts: [
      {
        part: 1,
        title: "Part 1: Listen and draw lines (Playground Friends)",
        instruction: "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để nối tên 5 bạn nhỏ ở sân chơi!",
        audioUrl: "audio/succeed_t8_L_p1.mp3",
        sceneKey: "succeed_t8_L_p1",
        idPrefix: "ST8_L1",
        fallbackSpeech: "1. Alice has long black hair holding a ball. 2. Grace has long brown hair standing next to a zebra. 3. Mark wears orange shorts playing with a yellow toy car. 4. Bill wears a hat with a skateboard. 5. Lucy wears a purple dress with brown hair.",
        step1Clips: [
          { id: "ST8_L1_C1", start: 78.0, end: 106.0, scriptEn: "Who's that girl? Her hair is **black** and she's **holding a ball**. Oh, that's **Alice**.", optionsVi: ["Alice là bạn gái tóc đen dài đang ôm quả bóng", "Alice là bạn gái đứng cạnh ngựa vằn", "Alice là bạn gái mặc váy tím"], answerVi: "Alice là bạn gái tóc đen dài đang ôm quả bóng" },
          { id: "ST8_L1_C2", start: 106.0, end: 125.0, scriptEn: "Who's the girl with **long brown hair** standing **next to a zebra**? That's **Grace**.", optionsVi: ["Grace là bạn gái mặc váy tím đứng trên cầu trượt", "Grace là bạn gái tóc nâu dài đứng cạnh thú nhún ngựa vằn", "Grace là bạn gái cầm bóng rổ"], answerVi: "Grace là bạn gái tóc nâu dài đứng cạnh thú nhún ngựa vằn" },
          { id: "ST8_L1_C3", start: 125.0, end: 150.0, scriptEn: "Can you see the boy in the **orange shorts**? It's **Mark**. He's playing with a **yellow toy car**.", optionsVi: ["Mark là cậu bé cầm ván trượt", "Mark là cậu bé mặc quần đùi cam chơi ô tô vàng trong hố cát", "Mark là cậu bé đặt chân lên bóng đá"], answerVi: "Mark là cậu bé mặc quần đùi cam chơi ô tô vàng trong hố cát" },
          { id: "ST8_L1_C4", start: 150.0, end: 170.0, scriptEn: "Who's the boy with the **skateboard**? Is he wearing a **hat**? Yes. That's **Bill**.", optionsVi: ["Bill là cậu bé đội mũ cầm ván trượt (skateboard)", "Bill là cậu bé chơi ô tô vàng (yellow car)", "Bill là cậu bé cầm bóng rổ nhỏ (small basketball)"], answerVi: "Bill là cậu bé đội mũ cầm ván trượt (skateboard)" },
          { id: "ST8_L1_C5", start: 170.0, end: 190.0, scriptEn: "Who's that girl wearing a **purple dress** with **brown hair**? That's **Lucy**.", optionsVi: ["Lucy là bạn gái đứng cạnh ngựa vằn", "Lucy là bạn gái tóc nâu mặc váy tím ở cầu trượt", "Lucy là bạn gái tóc đen cầm bóng"], answerVi: "Lucy là bạn gái tóc nâu mặc váy tím ở cầu trượt" }
        ],
        questions: [
          { id: "ST8_L1_1", type: "svg_match", audioSegment: { start: 78.0, end: 106.0 }, prompt: "Câu 1: Nối tên vào bạn **số 1** (black hair, holding a ball)", script: "That's **Alice**, with **black hair** holding a **ball**.", answer: "Alice" },
          { id: "ST8_L1_2", type: "svg_match", audioSegment: { start: 106.0, end: 125.0 }, prompt: "Câu 2: Nối tên vào bạn **số 2** (brown hair, next to a zebra)", script: "That's **Grace**, standing next to a **zebra**.", answer: "Grace" },
          { id: "ST8_L1_3", type: "svg_match", audioSegment: { start: 125.0, end: 150.0 }, prompt: "Câu 3: Nối tên vào bạn **số 3** (orange shorts, yellow toy car)", script: "It's **Mark**, playing with a **yellow toy car**.", answer: "Mark" },
          { id: "ST8_L1_4", type: "svg_match", audioSegment: { start: 150.0, end: 170.0 }, prompt: "Câu 4: Nối tên vào bạn **số 4** (boy with skateboard & hat)", script: "That's **Bill**, with the **skateboard**.", answer: "Bill" },
          { id: "ST8_L1_5", type: "svg_match", audioSegment: { start: 170.0, end: 190.0 }, prompt: "Câu 5: Nối tên vào bạn **số 5** (girl in purple dress, brown hair)", script: "That's **Lucy**, wearing a **purple dress**.", answer: "Lucy" }
        ]
      },
      {
        part: 2,
        title: "Part 2: Listen and write a name or a number (New Girl May)",
        instruction: "Bước 1: Nghe hiểu từng câu thoại về bạn mới May và chú chó Hugo. Qua Bước 1 sẽ mở khóa ô điền Tên / Số!",
        audioUrl: "audio/succeed_t8_L_p2.mp3",
        fallbackSpeech: "1. Green, G-R-E-E-N. 2. Ann Street, A-N-N. 3. House number 19. 4. Hugo, H-U-G-O. 5. Five years old.",
        step1Clips: [
          { id: "ST8_L2_C1", start: 50.0, end: 66.0, isNameSpelling: true, spellWord: "Green", scriptEn: "What's your family name? It's **Green**. **G-R-E-E-N**.", optionsVi: ["Họ của May là Green (G-R-E-E-N)", "Họ của May là Brown (B-R-O-W-N)", "Họ của May là White (W-H-I-T-E)"], answerVi: "Họ của May là Green (G-R-E-E-N)" },
          { id: "ST8_L2_C2", start: 80.0, end: 96.0, isNameSpelling: true, spellWord: "Ann", scriptEn: "Where do you live, May? In **Ann** Street. **A-N-N**.", optionsVi: ["May sống ở đường Park (P-A-R-K)", "May sống ở đường Ann (A-N-N)", "May sống ở đường Bean (B-E-A-N)"], answerVi: "May sống ở đường Ann (A-N-N)" },
          { id: "ST8_L2_C3", start: 108.0, end: 124.0, scriptEn: "What number's your house? It's **nineteen**.", optionsVi: ["Nhà May số 9 (nine)", "Nhà May số 19 (nineteen)", "Nhà May số 5 (five)"], answerVi: "Nhà May số 19 (nineteen)" },
          { id: "ST8_L2_C4", start: 136.0, end: 158.0, isNameSpelling: true, spellWord: "Hugo", scriptEn: "What's your dog's name? **Hugo**. That's **H-U-G-O**.", optionsVi: ["Chú chó tên là Hugo (H-U-G-O)", "Chú chó tên là Ben (B-E-N)", "Chú chó tên là Sam (S-A-M)"], answerVi: "Chú chó tên là Hugo (H-U-G-O)" },
          { id: "ST8_L2_C5", start: 168.0, end: 183.0, scriptEn: "How old is your dog? He's **five**.", optionsVi: ["Chú chó 9 tuổi (nine)", "Chú chó 5 tuổi (five)", "Chú chó 19 tuổi (nineteen)"], answerVi: "Chú chó 5 tuổi (five)" }
        ],
        questions: [
          { id: "ST8_L2_1", type: "input", isNameSpelling: true, spellWord: "Green", audioSegment: { start: 50.0, end: 66.0 }, prompt: "1. What is May's **family name**?", script: "It's **Green** (**G-R-E-E-N**).", answer: "Green", altAnswers: ["green"] },
          { id: "ST8_L2_2", type: "input", isNameSpelling: true, spellWord: "Ann", audioSegment: { start: 80.0, end: 96.0 }, prompt: "2. What is the name of May's **street**? → _____ Street", script: "In **Ann** Street (**A-N-N**).", answer: "Ann", altAnswers: ["ann"] },
          { id: "ST8_L2_3", type: "input", audioSegment: { start: 108.0, end: 124.0 }, prompt: "3. What **number** is May's house?", script: "It's **nineteen**.", answer: "19", altAnswers: ["nineteen"] },
          { id: "ST8_L2_4", type: "input", isNameSpelling: true, spellWord: "Hugo", audioSegment: { start: 136.0, end: 158.0 }, prompt: "4. What is May's **dog's** name?", script: "**Hugo** (**H-U-G-O**).", answer: "Hugo", altAnswers: ["hugo"] },
          { id: "ST8_L2_5", type: "input", audioSegment: { start: 168.0, end: 183.0 }, prompt: "5. How old is **Hugo**?", script: "He's **five**.", answer: "5", altAnswers: ["five"] }
        ]
      },
      {
        part: 3,
        title: "Part 3: Listen and tick (✓) A, B or C",
        instruction: "Bước 1: Nghe hiểu 5 đoạn hội thoại MP3 gốc. Qua Bước 1 sẽ mở khóa 3 thẻ hình A, B, C để bấm chọn trực tiếp!",
        audioUrl: "audio/succeed_t8_L_p3.mp3",
        fallbackSpeech: "1. Anna is riding her bike. 2. The dog is in the bathroom. 3. Tom chooses a piano for his room. 4. Mark is drinking apple juice. 5. Eva's new bag is next to the robot.",
        step1Clips: [
          { id: "ST8_L3_C1", start: 53.0, end: 68.0, scriptEn: "Can I go swimming? No, and you can't go dancing. Can I **ride my bike**? Of course, you can.", optionsVi: ["Anna đi bơi (go swimming)", "Anna đi nhảy múa (go dancing)", "Anna đi xe đạp (ride my bike)"], answerVi: "Anna đi xe đạp (ride my bike)" },
          { id: "ST8_L3_C2", start: 89.0, end: 106.0, scriptEn: "Is the dog in the garden? No. In the kitchen? No, it's **in the bathroom**.", optionsVi: ["Chú chó ở ngoài vườn (garden)", "Chú chó ở trong phòng tắm (bathroom)", "Chú chó ở trong nhà bếp (kitchen)"], answerVi: "Chú chó ở trong phòng tắm (bathroom)" },
          { id: "ST8_L3_C3", start: 122.0, end: 145.0, scriptEn: "I have a television and a radio. What about a **piano**? Yes, I'd like a **piano**.", optionsVi: ["Tom chọn một cây đàn piano", "Tom chọn một chiếc tivi", "Tom chọn một chiếc đài radio"], answerVi: "Tom chọn một cây đàn piano" },
          { id: "ST8_L3_C4", start: 169.0, end: 185.0, scriptEn: "Orange juice? No, I'm drinking **apple juice**.", optionsVi: ["Mark đang uống nước cam (orange juice)", "Mark đang uống nước chanh (lemonade)", "Mark đang uống nước ép táo (apple juice)"], answerVi: "Mark đang uống nước ép táo (apple juice)" },
          { id: "ST8_L3_C5", start: 215.0, end: 235.0, scriptEn: "It's not in the box and not on the table. Oh, I can see it now. It's **next to the robot**.", optionsVi: ["Cặp mới ở trong hộp (in the box)", "Cặp mới ở trên bàn (on the table)", "Cặp mới ở bên cạnh con rô-bốt (next to the robot)"], answerVi: "Cặp mới ở bên cạnh con rô-bốt (next to the robot)" }
        ],
        questions: [
          { id: "ST8_L3_1", audioSegment: { start: 46.0, end: 68.0 }, prompt: "1. What's **Anna** doing today?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t8_L_p3_q1_A.png" }, { letter: "B", src: "images/scenes/succeed_t8_L_p3_q1_B.png" }, { letter: "C", src: "images/scenes/succeed_t8_L_p3_q1_C.png" }], options: ["A", "B", "C"], answer: "C", script: "She can **ride her bike**." },
          { id: "ST8_L3_2", audioSegment: { start: 68.0, end: 106.0 }, prompt: "2. Where's the **dog**?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t8_L_p3_q2_A.png" }, { letter: "B", src: "images/scenes/succeed_t8_L_p3_q2_B.png" }, { letter: "C", src: "images/scenes/succeed_t8_L_p3_q2_C.png" }], options: ["A", "B", "C"], answer: "A", script: "It's **in the bathroom**." },
          { id: "ST8_L3_3", audioSegment: { start: 106.0, end: 145.0 }, prompt: "3. What does **Tom** choose for his room?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t8_L_p3_q3_A.png" }, { letter: "B", src: "images/scenes/succeed_t8_L_p3_q3_B.png" }, { letter: "C", src: "images/scenes/succeed_t8_L_p3_q3_C.png" }], options: ["A", "B", "C"], answer: "A", script: "I'd like a **piano**." },
          { id: "ST8_L3_4", audioSegment: { start: 162.0, end: 185.0 }, prompt: "4. What's **Mark** drinking?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t8_L_p3_q4_A.png" }, { letter: "B", src: "images/scenes/succeed_t8_L_p3_q4_B.png" }, { letter: "C", src: "images/scenes/succeed_t8_L_p3_q4_C.png" }], options: ["A", "B", "C"], answer: "C", script: "I'm drinking **apple juice**." },
          { id: "ST8_L3_5", audioSegment: { start: 192.0, end: 235.0 }, prompt: "5. Where's **Eva's new bag**?", optionImages: [{ letter: "A", src: "images/scenes/succeed_t8_L_p3_q5_A.png" }, { letter: "B", src: "images/scenes/succeed_t8_L_p3_q5_B.png" }, { letter: "C", src: "images/scenes/succeed_t8_L_p3_q5_C.png" }], options: ["A", "B", "C"], answer: "B", script: "It's **next to the robot**." }
        ]
      },
      {
        part: 4,
        title: "Part 4: Listen and colour the birds (Tô màu 5 chú chim)",
        instruction: "Bước 1: Nghe hiểu vị trí & màu sắc 5 chú chim từ MP3 gốc. Qua Bước 1 sẽ mở khóa tranh tô màu!",
        audioUrl: "audio/succeed_t8_L_p4.mp3",
        sceneKey: "succeed_t8_L_p4",
        idPrefix: "ST8_L4",
        fallbackSpeech: "1. Colour the bird on the table orange. 2. Colour the bird under the tree yellow. 3. Colour the bird next to the boy green. 4. Colour the bird in front of the ball blue. 5. Colour the bird between the two lizards black.",
        step1Clips: [
          { id: "ST8_L4_C1", start: 43.0, end: 58.0, scriptEn: "Now find the bird **on the table**. Can you colour that bird **orange**?", optionsVi: ["Tô màu CAM (orange) chú chim trên chiếc bàn gỗ", "Tô màu VÀNG (yellow) chú chim trên bàn", "Tô màu ĐEN (black) chú chim giữa hai thằn lằn"], answerVi: "Tô màu CAM (orange) chú chim trên chiếc bàn gỗ" },
          { id: "ST8_L4_C2", start: 74.0, end: 88.0, scriptEn: "Look at the bird **under the tree**. Colour it **yellow**.", optionsVi: ["Tô màu XANH LÁ (green) chú chim dưới gốc cây", "Tô màu VÀNG (yellow) chú chim dưới gốc cây", "Tô màu XANH DƯƠNG (blue) chú chim trước bóng"], answerVi: "Tô màu VÀNG (yellow) chú chim dưới gốc cây" },
          { id: "ST8_L4_C3", start: 102.0, end: 117.0, scriptEn: "Can you see the bird **next to the boy**? Colour it **green**.", optionsVi: ["Tô màu XANH LÁ (green) chú chim bên cạnh cậu bé", "Tô màu CAM (orange) chú chim cạnh cậu bé", "Tô màu ĐEN (black) chú chim cạnh cậu bé"], answerVi: "Tô màu XANH LÁ (green) chú chim bên cạnh cậu bé" },
          { id: "ST8_L4_C4", start: 132.0, end: 147.0, scriptEn: "There's a bird **in front of the ball**. Colour it **blue**.", optionsVi: ["Tô màu VÀNG (yellow) chú chim trước quả bóng", "Tô màu XANH DƯƠNG (blue) chú chim cạnh/trước quả bóng", "Tô màu ĐEN (black) chú chim trước quả bóng"], answerVi: "Tô màu XANH DƯƠNG (blue) chú chim cạnh/trước quả bóng" },
          { id: "ST8_L4_C5", start: 163.0, end: 182.0, scriptEn: "Can you see the bird **between the two lizards**? Colour this bird **black**.", optionsVi: ["Tô màu ĐEN (black) chú chim giữa hai con thằn lằn", "Tô màu XANH LÁ (green) chú chim giữa hai thằn lằn", "Tô màu CAM (orange) chú chim giữa hai thằn lằn"], answerVi: "Tô màu ĐEN (black) chú chim giữa hai con thằn lằn" }
        ],
        questions: [
          { id: "ST8_L4_1", type: "svg_colour", audioSegment: { start: 43.0, end: 58.0 }, prompt: "Câu 1: Tô màu chú chim **số 1** (on the table)", script: "Colour the bird **on the table** **orange**.", answer: "orange" },
          { id: "ST8_L4_2", type: "svg_colour", audioSegment: { start: 74.0, end: 88.0 }, prompt: "Câu 2: Tô màu chú chim **số 2** (under the tree)", script: "Colour the bird **under the tree** **yellow**.", answer: "yellow" },
          { id: "ST8_L4_3", type: "svg_colour", audioSegment: { start: 102.0, end: 117.0 }, prompt: "Câu 3: Tô màu chú chim **số 3** (next to the boy)", script: "Colour the bird **next to the boy** **green**.", answer: "green" },
          { id: "ST8_L4_4", type: "svg_colour", audioSegment: { start: 132.0, end: 147.0 }, prompt: "Câu 4: Tô màu chú chim **số 4** (in front of the ball)", script: "Colour the bird **in front of the ball** **blue**.", answer: "blue" },
          { id: "ST8_L4_5", type: "svg_colour", audioSegment: { start: 163.0, end: 182.0 }, prompt: "Câu 5: Tô màu chú chim **số 5** (between the two lizards)", script: "Colour the bird **between the two lizards** **black**.", answer: "black" }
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
          { id: "ST8_RW1_1", type: "tickcross", image: "images/scenes/succeed_t8_RW_p1_1.png", prompt: "1. These are skateboards.", answer: "tick" },
          { id: "ST8_RW1_2", type: "tickcross", image: "images/scenes/succeed_t8_RW_p1_2.png", prompt: "2. These are sausages.", answer: "cross" },
          { id: "ST8_RW1_3", type: "tickcross", image: "images/scenes/succeed_t8_RW_p1_3.png", prompt: "3. This is a laptop.", answer: "cross" },
          { id: "ST8_RW1_4", type: "tickcross", image: "images/scenes/succeed_t8_RW_p1_4.png", prompt: "4. This is a train.", answer: "tick" },
          { id: "ST8_RW1_5", type: "tickcross", image: "images/scenes/succeed_t8_RW_p1_5.png", prompt: "5. This is a boat.", answer: "cross" }
        ]
      },
      {
        part: 2,
        title: "Part 2: Look and read. Write YES or NO (Family Dinner)",
        instruction: "Bước 1: Hiểu nghĩa 5 câu nhận định trước (ẩn tranh). Đạt ≥80% sẽ mở khóa Bước 2 để nhìn tranh chọn YES / NO!",
        sceneImage: "images/scenes/succeed_t8_RW_p2.png",
        step1Title: "🔒 Bước 1 / 2: Hiểu đúng nghĩa từng câu nhận định (đạt ≥80% để mở khóa tranh bữa tối)",
        step2ButtonText: "🔓 Tiếp tục → Mở khóa Bước 2: Nhìn tranh chọn YES/NO",
        step1Prep: [
          { id: "T8_RW2_P1", promptEn: "The cat is sleeping on the floor.", audioEn: "The cat is sleeping on the floor.", optionsVi: ["Chú mèo đang ngủ trên sàn nhà.", "Chú mèo đang ngồi trên ghế xanh.", "Chú mèo đang uống sữa."], answerVi: "Chú mèo đang ngủ trên sàn nhà." },
          { id: "T8_RW2_P2", promptEn: "The man is wearing a green T-shirt.", audioEn: "The man is wearing a green T-shirt.", optionsVi: ["Người đàn ông đang mặc áo thun xanh lá.", "Người đàn ông đang đội mũ.", "Người đàn ông đang uống nước."], answerVi: "Người đàn ông đang mặc áo thun xanh lá." },
          { id: "T8_RW2_P3", promptEn: "The woman is eating chips.", audioEn: "The woman is eating chips.", optionsVi: ["Người phụ nữ đang ăn bánh mì kẹp.", "Người phụ nữ đang ăn khoai tây chiên.", "Người phụ nữ đang ăn nho."], answerVi: "Người phụ nữ đang ăn khoai tây chiên." },
          { id: "T8_RW2_P4", promptEn: "The boy is eating a burger.", audioEn: "The boy is eating a burger.", optionsVi: ["Cậu bé đang ăn một cái bánh mì kẹp thịt (burger).", "Cậu bé đang uống sữa (milk).", "Cậu bé đang chơi bóng (playing with a ball)."], answerVi: "Cậu bé đang ăn một cái bánh mì kẹp thịt (burger)." },
          { id: "T8_RW2_P5", promptEn: "There are three people and a cat in the room.", audioEn: "There are three people and a cat in the room.", optionsVi: ["Có bốn người trong phòng.", "Có ba người và một chú mèo trong phòng.", "Có hai chú chó trong phòng."], answerVi: "Có ba người và một chú mèo trong phòng." }
        ],
        questions: [
          { id: "ST8_RW2_1", type: "yesno", prompt: "1. The cat is sleeping on the floor.", answer: "no" },
          { id: "ST8_RW2_2", type: "yesno", prompt: "2. The man is wearing a green T-shirt.", answer: "no" },
          { id: "ST8_RW2_3", type: "yesno", prompt: "3. The woman is eating chips.", answer: "yes" },
          { id: "ST8_RW2_4", type: "yesno", prompt: "4. The boy is eating a burger.", answer: "yes" },
          { id: "ST8_RW2_5", type: "yesno", prompt: "5. There are three people and a cat in the room.", answer: "no" }
        ]
      },
      {
        part: 3,
        title: "Part 3: Spelling – At School (Look at the pictures and write)",
        instruction: "Nhìn tranh chủ đề Trường học và gõ đúng từ tiếng Anh.",
        questions: [
          { id: "ST8_RW3_1", type: "input", image: "images/scenes/succeed_t8_RW_p3_1.png", prompt: "1. (n, e, h, c, r, i, l, d)", answer: "children" },
          { id: "ST8_RW3_2", type: "input", image: "images/scenes/succeed_t8_RW_p3_2.png", prompt: "2. (t, r, a, e, e, c, h)", answer: "teacher" },
          { id: "ST8_RW3_3", type: "input", image: "images/scenes/succeed_t8_RW_p3_3.png", prompt: "3. (l, a, r, s, s, o, o, c, m)", answer: "classroom" },
          { id: "ST8_RW3_4", type: "input", image: "images/scenes/succeed_t8_RW_p3_4.png", prompt: "4. (l, p, y, a, r, g, u, o, d, n)", answer: "playground" },
          { id: "ST8_RW3_5", type: "input", image: "images/scenes/succeed_t8_RW_p3_5.png", prompt: "5. (r, a, o, d, b)", answer: "board" }
        ]
      },
      {
        part: 4,
        title: "Part 4: Read this. Choose a word from the box (A Zoo)",
        instruction: "Bước 1: Hoàn thành Phần 1A (kho từ) + Phần 1B (hiểu nghĩa từng câu đầy đủ). Đạt ≥80% sẽ mở khóa Bước 2 để gõ trực tiếp vào đoạn văn!",
        sceneImage: "images/scenes/succeed_t8_RW_p4.png",
        step1Title: "🔒 Bước 1 / 2: Phần 1A (Kho từ) + Phần 1B (Hiểu nghĩa từng câu đầy đủ) — Đạt ≥80% để mở khóa Bước 2",
        step2ButtonText: "🔓 Tiếp tục → Mở khóa Bước 2: Nhìn Kho từ & Gõ vào đoạn văn",
        step1Prep: [
          { id: "T8_RW4_A1", section: "1A", sectionTitle: "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ", promptEn: "elephants", audioEn: "elephants", optionsVi: ["những con voi", "những con ếch", "máy ảnh"], answerVi: "những con voi" },
          { id: "T8_RW4_A2", section: "1A", promptEn: "frogs", audioEn: "frogs", optionsVi: ["những con ếch", "bãi biển", "đồ ăn"], answerVi: "những con ếch" },
          { id: "T8_RW4_A3", section: "1A", promptEn: "children", audioEn: "children", optionsVi: ["những bức ảnh", "trẻ em / các bạn nhỏ", "những con khỉ"], answerVi: "trẻ em / các bạn nhỏ" },
          { id: "T8_RW4_A4", section: "1A", promptEn: "food", audioEn: "food", optionsVi: ["đồ ăn / thức ăn", "máy ảnh", "bãi biển"], answerVi: "đồ ăn / thức ăn" },
          { id: "T8_RW4_A5", section: "1A", promptEn: "photos", audioEn: "photos", optionsVi: ["những con voi", "những bức ảnh", "những con ếch"], answerVi: "những bức ảnh" },
          { id: "T8_RW4_B1", section: "1B", sectionTitle: "Phần 1B – Hiểu nghĩa từng câu đầy đủ (vẫn để trống phần cần điền)", promptEn: "There are many big animals like monkeys, crocodiles, tigers, giraffes and **___ with long noses**.", audioEn: "There are many big animals with long noses.", optionsVi: ["Có nhiều loài thú lớn như khỉ, cá sấu, hổ, hươu cao cổ và ... có chiếc mũi dài.", "Có rất nhiều xe hơi trong sở thú.", "Những con vật rất nhỏ bé."], answerVi: "Có nhiều loài thú lớn như khỉ, cá sấu, hổ, hươu cao cổ và ... có chiếc mũi dài." },
          { id: "T8_RW4_B2", section: "1B", promptEn: "There are small animals, too. There are **lizards, ___, chickens, mice and spiders**.", audioEn: "There are small animals too, like lizards, chickens, mice and spiders.", optionsVi: ["Cũng có những con vật nhỏ như thằn lằn, ..., gà, chuột và nhện.", "Không có con vật nhỏ nào ở sở thú.", "Chỉ có duy nhất một con voi."], answerVi: "Cũng có những con vật nhỏ như thằn lằn, ..., gà, chuột và nhện." },
          { id: "T8_RW4_B3", section: "1B", promptEn: "Many **___ like going to the zoo with their teachers**.", audioEn: "Many students like going to the zoo with their teachers.", optionsVi: ["Nhiều ... thích đi sở thú cùng thầy cô giáo.", "Thầy cô giáo sống ở sở thú.", "Không ai thích đi sở thú."], answerVi: "Nhiều ... thích đi sở thú cùng thầy cô giáo." },
          { id: "T8_RW4_B4", section: "1B", promptEn: "They **give ___ to the animals** and they play with them.", audioEn: "They give something to the animals and play with them.", optionsVi: ["Họ cho các con vật ... và chơi cùng chúng.", "Họ mang các con vật về nhà.", "Họ lái ô tô trong sở thú."], answerVi: "Họ cho các con vật ... và chơi cùng chúng." },
          { id: "T8_RW4_B5", section: "1B", promptEn: "People **like taking ___ with animals** and show them to their friends.", audioEn: "People like taking pictures with animals.", optionsVi: ["Mọi người thích chụp ... cùng các con vật và khoe với bạn bè.", "Mọi người thích bơi cùng cá sấu.", "Mọi người không thích chụp ảnh."], answerVi: "Mọi người thích chụp ... cùng các con vật và khoe với bạn bè." }
        ],
        wordBank: [
          { word: "monkeys", image: "images/vocab/wb_t8_monkeys.png", isExample: true },
          { word: "photos", image: "images/vocab/wb_t8_photos.png" },
          { word: "camera", image: "images/vocab/wb_t8_camera.png" },
          { word: "frogs", image: "images/vocab/wb_t8_frogs.png" },
          { word: "food", image: "images/vocab/wb_t8_food.png" },
          { word: "elephants", image: "images/vocab/wb_t8_elephants.png" },
          { word: "beach", image: "images/vocab/wb_t8_beach.png" },
          { word: "children", image: "images/vocab/wb_t8_children.png" }
        ],
        passage: "Many animals live in zoos. There are many big animals like <b>monkeys</b> that jump on the trees, crocodiles, tigers, giraffes and <b>(1) _____</b> with long noses. There are small animals, too. There are lizards, <b>(2) _____</b>, chickens, mice and spiders. Many <b>(3) _____</b> like going to the zoo with their teachers. They give <b>(4) _____</b> to the animals and they play with them. People like taking <b>(5) _____</b> with animals and show them to their friends.",
        questions: [
          { id: "ST8_RW4_1", type: "input", isWordBankInput: true, prompt: "Chỗ trống (1)", answer: "elephants" },
          { id: "ST8_RW4_2", type: "input", isWordBankInput: true, prompt: "Chỗ trống (2)", answer: "frogs" },
          { id: "ST8_RW4_3", type: "input", isWordBankInput: true, prompt: "Chỗ trống (3)", answer: "children" },
          { id: "ST8_RW4_4", type: "input", isWordBankInput: true, prompt: "Chỗ trống (4)", answer: "food" },
          { id: "ST8_RW4_5", type: "input", isWordBankInput: true, prompt: "Chỗ trống (5)", answer: "photos" }
        ]
      },
      {
        part: 5,
        title: "Part 5: Story Pictures – Family Picnic (Write ONE-word answers)",
        instruction: "Bước 1: Hiểu nghĩa 5 câu hỏi tiếng Anh trước. Đạt ≥80% sẽ mở khóa 3 tranh câu chuyện để trả lời 1 từ!",
        storyImages: [
          { src: "images/scenes/succeed_t8_RW_p5_1.png", label: "Picture 1 (Tranh 1)" },
          { src: "images/scenes/succeed_t8_RW_p5_2.png", label: "Picture 2 (Tranh 2)" },
          { src: "images/scenes/succeed_t8_RW_p5_3.png", label: "Picture 3 (Tranh 3)" }
        ],
        step1Title: "🔒 Bước 1 / 2: Hiểu đúng nghĩa của từng câu hỏi (đạt ≥80% để mở khóa 3 tranh câu chuyện)",
        step1Prep: [
          { id: "T8_RW5_P1", promptEn: "What's the woman eating?", optionsVi: ["Người phụ nữ đang ăn gì?", "Người phụ nữ đang mặc áo gì?", "Người phụ nữ ngồi ở đâu?"], answerVi: "Người phụ nữ đang ăn gì?" },
          { id: "T8_RW5_P2", promptEn: "What's the girl doing?", optionsVi: ["Bạn gái đang ngủ?", "Bạn gái đang làm gì?", "Bạn gái đang ăn nho?"], answerVi: "Bạn gái đang làm gì?" },
          { id: "T8_RW5_P3", promptEn: "What is the cat doing?", optionsVi: ["Chú mèo màu gì?", "Chú mèo đang làm gì?", "Chú mèo ở trên cây?"], answerVi: "Chú mèo đang làm gì?" },
          { id: "T8_RW5_P4", promptEn: "How many dogs are there?", optionsVi: ["Có bao nhiêu con chó?", "Con chó màu gì?", "Con chó đang ăn gì?"], answerVi: "Có bao nhiêu con chó?" },
          { id: "T8_RW5_P5", promptEn: "What's in front of the cat?", optionsVi: ["Con gì ở phía trước chú mèo?", "Chú mèo đang ở đâu?", "Ai đang đuổi chú mèo?"], answerVi: "Con gì ở phía trước chú mèo?" }
        ],
        questions: [
          { id: "ST8_RW5_1", type: "input", prompt: "1. What's the woman eating? (Picture 1) → _____", answer: "bread" },
          { id: "ST8_RW5_2", type: "input", prompt: "2. What's the girl doing? (Picture 2) → _____", answer: "writing", altAnswers: ["drawing"] },
          { id: "ST8_RW5_3", type: "input", prompt: "3. What is the cat doing? (Picture 2) → _____", answer: "sleeping" },
          { id: "ST8_RW5_4", type: "input", prompt: "4. How many dogs are there? (Picture 3) → _____", answer: "2", altAnswers: ["two"] },
          { id: "ST8_RW5_5", type: "input", prompt: "5. What's in front of the cat? (Picture 3) → a _____", answer: "mouse" }
        ]
      }
    ]
  },

  speaking: {
    interactive: {
      sceneImage: "images/scenes/succeed_t8_S_scene.png",
      hotspots: {
        woman:  { x: 33, y: 35, r: 16, rh: 40, label: "woman" },
        rubber: { x: 10, y: 32, r: 8,  rh: 10, label: "rubber" },
        milk:   { x: 42, y: 49, r: 8,  rh: 14, label: "milk" },
        apples: { x: 48, y: 55, r: 12, rh: 12, label: "apples" },
        boy:    { x: 58, y: 42, r: 16, rh: 32, label: "boy at the table" }
      },
      pointHotspotKeys: ["woman", "rubber", "milk", "apples", "boy"],
      dropZones: {
        under_chair:      { x: 58, y: 72 },
        in_front_of_girl: { x: 78, y: 70 },
        between_bananas:  { x: 77, y: 37 }
      },
      part1Cards: [
        { id: "carrot",     label: "carrot",     image: "images/scenes/obj_t8_carrot.png" },
        { id: "tablet",     label: "tablet",     image: "images/scenes/obj_t8_tablet.png" },
        { id: "watermelon", label: "watermelon", image: "images/scenes/obj_t8_watermelon.png" },
        { id: "horse",      label: "horse",      image: "images/scenes/obj_t8_horse.png" },
        { id: "telephone",  label: "telephone",  image: "images/scenes/obj_t8_telephone.png" },
        { id: "bird",       label: "bird",       image: "images/scenes/obj_t8_bird.png" },
        { id: "tshirt",     label: "T-shirt",    image: "images/scenes/obj_t8_tshirt.png" },
        { id: "trousers",   label: "trousers",   image: "images/scenes/obj_t8_trousers.png" }
      ],
      steps: [
        { id: "SP_INTRO", partLabel: "Mở đầu (Intro)", mode: "speak", examinerEn: "Hello. My name's Ms Smith. What's your name?", questionVi: "Xin chào. Tên cô là Ms Smith. Tên con là gì?", backupEn: "What's your name?", evalType: "open", topic: "name", sampleAnswer: "Hello! My name's Minh Anh." },
        { id: "SP_P1_INTRO", partLabel: "Part 1: Kitchen Scene (Giới thiệu)", mode: "scene_intro", highlightKey: "woman", examinerEn: "Look at this. This is a kitchen. It's a nice room. Here's a woman.", hintVi: "Quan sát phòng bếp và người phụ nữ (woman) rồi bấm Tiếp tục." },
        { id: "SP_P1_RUBBER", partLabel: "Part 1: Chạm đồ vật trên tranh (1/2)", mode: "point_scene", targetKey: "rubber", examinerEn: "Where's the rubber?", questionVi: "Cục tẩy ở đâu?", backupEn: "Is this the rubber?", hintVi: "Chạm trực tiếp vào cục tẩy nhỏ nằm trên bàn học bên trái." },
        { id: "SP_P1_MILK", partLabel: "Part 1: Chạm đồ vật trên tranh (2/2)", mode: "point_scene", targetKey: "milk", examinerEn: "Where's the milk?", questionVi: "Hộp sữa ở đâu?", backupEn: "Is this the milk?", hintVi: "Chạm trực tiếp vào hộp sữa màu trắng xanh ở bên phải." },
        { id: "SP_P1_CARROT", partLabel: "Part 1: Thẻ đồ vật 1/3 – Carrot", mode: "pick_and_place", cardId: "carrot", dropZoneKey: "under_chair", pickExaminerEn: "Now look at these. Which is the carrot?", pickHintVi: "Tìm và chạm đúng thẻ củ cà rốt (carrot) trong 8 thẻ.", placeExaminerEn: "I'm putting the carrot next to the dog. Now you put the carrot under the chair.", placeBackupEn: "Where's the chair? Under the chair.", placeHintVi: "Kéo thả thẻ củ cà rốt đặt dưới cái ghế cậu bé đang ngồi." },
        { id: "SP_P1_TABLET", partLabel: "Part 1: Thẻ đồ vật 2/3 – Tablet", mode: "pick_and_place", cardId: "tablet", dropZoneKey: "in_front_of_girl", pickExaminerEn: "Which is the tablet?", pickHintVi: "Tìm và chạm đúng thẻ máy tính bảng (tablet) trong 8 thẻ.", placeExaminerEn: "Put the tablet in front of the girl.", placeBackupEn: "Where's the girl? In front of the girl.", placeHintVi: "Kéo thả thẻ máy tính bảng đặt phía trước bạn gái đứng giữa bếp." },
        { id: "SP_P1_WATERMELON", partLabel: "Part 1: Thẻ đồ vật 3/3 – Watermelon", mode: "pick_and_place", cardId: "watermelon", dropZoneKey: "between_bananas", pickExaminerEn: "Which is the watermelon?", pickHintVi: "Tìm và chạm đúng thẻ miếng dưa hấu (watermelon) trong 8 thẻ.", placeExaminerEn: "Put the watermelon between the bananas.", placeBackupEn: "Where are the bananas? Between the bananas.", placeHintVi: "Kéo thả thẻ dưa hấu đặt ở giữa hai quả chuối trên bàn." },
        { id: "SP_P2_APPLES_1", partLabel: "Part 2: Chi tiết tranh (Apples – Câu 1/3)", mode: "scene_speak", highlightKey: "apples", examinerEn: "Now, what are these?", questionVi: "Đây là những quả gì?", backupEn: "Are these apples?", evalType: "fixed", keywords: ["apple", "apples"], sampleAnswer: "They're apples." },
        { id: "SP_P2_APPLES_2", partLabel: "Part 2: Chi tiết tranh (Apples – Câu 2/3)", mode: "scene_speak", highlightKey: "apples", examinerEn: "What colour are they?", questionVi: "Chúng màu gì?", backupEn: "Are they red?", evalType: "fixed", keywords: ["red", "purple", "brown"], sampleAnswer: "They're red." },
        { id: "SP_P2_APPLES_3", partLabel: "Part 2: Chi tiết tranh (Apples – Câu 3/3)", mode: "scene_speak", highlightKey: "apples", examinerEn: "How many apples are there?", questionVi: "Có bao nhiêu quả táo?", backupEn: "Are there two?", evalType: "fixed", keywords: ["two", "2"], sampleAnswer: "Two. / There are two apples." },
        { id: "SP_P2_WOMAN", partLabel: "Part 2: Chi tiết tranh (Woman)", mode: "scene_speak", highlightKey: "woman", examinerEn: "What's the woman doing?", questionVi: "Người phụ nữ đang làm gì?", backupEn: "Is she holding a cake?", evalType: "fixed", keywords: ["cake", "holding", "hold", "baking", "cooking", "making"], sampleAnswer: "She's holding a cake." },
        { id: "SP_P2_BOY", partLabel: "Part 2: Chi tiết tranh (Boy at table)", mode: "scene_speak", highlightKey: "boy", examinerEn: "Tell me about this boy.", questionVi: "Hãy kể cho cô nghe về cậu bé ngồi bàn bên trái.", backupEn: "Is he sitting on a chair? Is he reading a book?", evalType: "describe", keywords: ["chair", "sitting", "sit", "reading", "read", "book", "blue", "t-shirt", "tshirt", "shirt", "black", "hair", "desk", "table", "boy", "he is", "he's", "wearing"], sampleAnswer: "He's sitting on a chair. He's reading a book. He's wearing a blue T-shirt." },
        { id: "SP_P3_HORSE_1", partLabel: "Part 3.1: Object Card – Horse (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t8_horse.png", examinerEn: "What's this?", questionVi: "Đây là con gì?", backupEn: "Is it a horse?", evalType: "fixed", keywords: ["horse", "horses"], sampleAnswer: "It's a horse." },
        { id: "SP_P3_HORSE_2", partLabel: "Part 3.1: Object Card – Horse (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t8_horse.png", examinerEn: "Can you ride a horse?", questionVi: "Con có biết cưỡi ngựa không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "No, I can't." },
        { id: "SP_P3_HORSE_3", partLabel: "Part 3.1: Object Card – Horse (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t8_horse.png", examinerEn: "Which is your favourite animal?", questionVi: "Con vật yêu thích nhất của con là gì?", backupEn: "Are monkeys your favourite animals?", evalType: "open", topic: "animal", sampleAnswer: "My favourite animals are monkeys / dogs." },
        { id: "SP_P3_PHONE_1", partLabel: "Part 3.2: Object Card – Telephone (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t8_telephone.png", examinerEn: "What's this?", questionVi: "Đây là cái gì?", backupEn: "Is it a telephone?", evalType: "fixed", keywords: ["telephone", "phone"], sampleAnswer: "It's a telephone." },
        { id: "SP_P3_PHONE_2", partLabel: "Part 3.2: Object Card – Telephone (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t8_telephone.png", examinerEn: "Do you have a telephone?", questionVi: "Con có điện thoại không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do. / No, I don't." },
        { id: "SP_P3_PHONE_3", partLabel: "Part 3.2: Object Card – Telephone (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t8_telephone.png", examinerEn: "What colour is your telephone?", questionVi: "Điện thoại nhà con màu gì?", backupEn: "Is it black or yellow?", evalType: "fixed", keywords: ["black", "white", "blue", "yellow", "red", "pink", "grey", "gray", "silver", "gold"], sampleAnswer: "It's black / blue." },
        { id: "SP_P3_BIRD_1", partLabel: "Part 3.3: Object Card – Bird (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t8_bird.png", examinerEn: "What's this?", questionVi: "Đây là con gì?", backupEn: "Is this a bird?", evalType: "fixed", keywords: ["bird", "birds"], sampleAnswer: "It's a bird." },
        { id: "SP_P3_BIRD_2", partLabel: "Part 3.3: Object Card – Bird (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t8_bird.png", examinerEn: "Do you like birds?", questionVi: "Con có thích chim không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do." },
        { id: "SP_P3_BIRD_3", partLabel: "Part 3.3: Object Card – Bird (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t8_bird.png", examinerEn: "What pet would you like to have?", questionVi: "Con muốn nuôi thú cưng gì?", backupEn: "Would you like to have a cat?", evalType: "open", topic: "animal", sampleAnswer: "I would like to have a cat / a dog." },
        { id: "SP_P3_TSHIRT_1", partLabel: "Part 3.4: Object Card – T-shirt (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_t8_tshirt.png", examinerEn: "What's this?", questionVi: "Đây là cái gì?", backupEn: "Is this a T-shirt?", evalType: "fixed", keywords: ["t-shirt", "tshirt", "shirt"], sampleAnswer: "It's a T-shirt." },
        { id: "SP_P3_TSHIRT_2", partLabel: "Part 3.4: Object Card – T-shirt (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_t8_tshirt.png", examinerEn: "Do you wear a T-shirt?", questionVi: "Con có mặc áo thun không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do." },
        { id: "SP_P3_TSHIRT_3", partLabel: "Part 3.4: Object Card – T-shirt (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_t8_tshirt.png", examinerEn: "What colour is your T-shirt?", questionVi: "Áo thun của con màu gì?", backupEn: "Is it pink or blue?", evalType: "fixed", keywords: ["pink", "blue", "white", "red", "yellow", "green", "black", "orange", "purple"], sampleAnswer: "It's pink / blue." },
        { id: "SP_P4_1", partLabel: "Part 4: Câu hỏi cá nhân (Câu 1/3)", mode: "speak", examinerEn: "Now, can you ride a bike?", questionVi: "Con có biết đi xe đạp không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I can." },
        { id: "SP_P4_2", partLabel: "Part 4: Câu hỏi cá nhân (Câu 2/3)", mode: "speak", examinerEn: "Where do you ride your bike?", questionVi: "Con thường đạp xe ở đâu?", backupEn: "Do you ride your bike in the garden?", evalType: "fixed", keywords: ["garden", "park", "street", "road", "home", "house", "outside", "yard"], sampleAnswer: "In the park / in the garden." },
        { id: "SP_P4_3", partLabel: "Part 4: Câu hỏi cá nhân (Câu 3/3)", mode: "speak", examinerEn: "Who do you ride your bike with?", questionVi: "Con thường đạp xe cùng với ai?", backupEn: "Do you ride your bike with your brother or sister?", evalType: "open", topic: "people", sampleAnswer: "I ride my bike with my brother / sister / friends." },
        { id: "SP_CLOSING", partLabel: "Kết thúc Speaking", mode: "closing", examinerEn: "OK. Thank you. Goodbye.", sampleAnswer: "Thank you. Goodbye!" }
      ]
    },
    parts: []
  }
};
