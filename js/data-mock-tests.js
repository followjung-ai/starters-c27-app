/**
 * Dữ liệu Phòng thi ảo 4 kỹ năng (Chuẩn 15 Khiên Cambridge Pre A1 Starters)
 * - MOCK_01: Collins Pre A1 Starters - Test 1 (Tích hợp ảnh PNG gốc trích từ PDF + Audio MP3 gốc)
 * - MOCK_02: Đề luyện tập mẫu dùng Web Speech API (dự phòng khi chưa có MP3)
 * Ngoài ra, hệ thống sẽ tự động gộp thêm các đề từ Sheet "DE_THI_AO" trên Google Sheets nếu có.
 */
window.DEFAULT_MOCK_TESTS = [
  {
    id: "MOCK_01",
    name: "Mock Test 01 – Collins Pre A1 Starters (Test 1)",
    subtitle: "Đề chuẩn kèm file nghe MP3 gốc & tranh PDF rõ nét",
    badge: "Audio MP3 gốc",
    listening: {
      parts: [
        {
          part: 1,
          title: "Part 1: Listen and match the names (Nối/chọn nhân vật)",
          instruction: "Nghe audio và chọn đúng mô tả nhân vật tương ứng với từng tên trong tranh. (Ví dụ: Eva là bạn gái đeo mũ xanh lá đang cầm máy ảnh).",
          audioUrl: "audio/test1_L_p1.mp3",
          image: "images/test1_L_p1.png",
          fallbackSpeech: "Look at the birthday party picture. Alice is the girl with blonde hair sitting at the table next to the birthday cake. Mark is the boy with glasses sitting on a stool drinking orange juice. Hugo is the boy in a blue T-shirt standing near the wall holding a phone. Grace is the woman with glasses holding the birthday cake. Nick is the boy with a blue party hat eating a piece of cake.",
          questions: [
            {
              id: "L1_1",
              prompt: "1. Who is **Alice**?",
              options: [
                "A. Cô bé tóc vàng đội mũ đỏ ngồi cạnh bánh sinh nhật",
                "B. Người phụ nữ đeo kính đang bưng bánh sinh nhật",
                "C. Cậu bé đeo kính ngồi ghế đẩu uống nước cam"
              ],
              answer: "A",
              hintVi: "Nghe mô tả về bạn gái tóc vàng (blonde hair) ở bàn tiệc."
            },
            {
              id: "L1_2",
              prompt: "2. Who is **Mark**?",
              options: [
                "A. Cậu bé mặc áo xanh đứng cạnh tường",
                "B. Cậu bé đeo kính ngồi ghế đẩu uống nước cam",
                "C. Người đàn ông mặc áo sơ mi trắng ngồi ghế"
              ],
              answer: "B",
              hintVi: "Chú ý chi tiết đeo kính (glasses) và uống nước cam (drinking)."
            },
            {
              id: "L1_3",
              prompt: "3. Who is **Hugo**?",
              options: [
                "A. Cậu bé đội mũ xanh dương đang ăn bánh",
                "B. Cậu bé mặc áo phông xanh đứng gần tường",
                "C. Cô bé đội mũ xanh lá cầm máy ảnh"
              ],
              answer: "B",
              hintVi: "Hugo đứng phía sau gần bức tường."
            },
            {
              id: "L1_4",
              prompt: "4. Who is **Grace**?",
              options: [
                "A. Cô bé tóc vàng ngồi bên bàn",
                "B. Cậu bé đội mũ xanh dương",
                "C. Người phụ nữ đeo kính đang bưng bánh sinh nhật"
              ],
              answer: "C",
              hintVi: "Grace đang cầm chiếc bánh sinh nhật (holding the cake)."
            },
            {
              id: "L1_5",
              prompt: "5. Who is **Nick**?",
              options: [
                "A. Cậu bé đội mũ tiệc màu xanh dương đang ăn",
                "B. Người đàn ông ngồi trên ghế",
                "C. Cậu bé đeo kính ngồi ghế đẩu"
              ],
              answer: "A",
              hintVi: "Nick đội mũ xanh dương và ngồi ăn cạnh Mark."
            }
          ]
        },
        {
          part: 2,
          title: "Part 2: Listen and write a name or a number (Nghe đánh vần tên & số)",
          instruction: "Nghe và điền ĐÚNG 1 tên riêng hoặc 1 con số vào ô trống. (Ví dụ: Lucy's house = 18, boy's name = Tom).",
          audioUrl: "audio/test1_L_p2.mp3",
          image: "images/test1_L_p2.png",
          fallbackSpeech: "Question 1: How many sisters has Tom got? He has got one sister. Question 2: What is Lucy's sister's name? Her name is Pat. P A T. Question 3: How old is Lucy's cat? It is twelve years old. Question 4: What is Lucy's favourite cat's name? Sam. S A M. Question 5: How many cats has Lucy got? She has got three cats.",
          questions: [
            { id: "L2_1", type: "input", prompt: "1. How many sisters has Tom got?", answer: "1", altAnswers: ["one"], hintVi: "Nghe số lượng chị/em gái của Tom (nhập số)." },
            { id: "L2_2", type: "input", prompt: "2. What's Lucy's sister's name?", answer: "Pat", altAnswers: ["pat"], hintVi: "Nghe đánh vần tên gồm 3 chữ cái: P - A - T." },
            { id: "L2_3", type: "input", prompt: "3. How old is Lucy's cat?", answer: "12", altAnswers: ["twelve"], hintVi: "Nghe số tuổi của con mèo (12)." },
            { id: "L2_4", type: "input", prompt: "4. What's Lucy's favourite cat's name?", answer: "Sam", altAnswers: ["sam"], hintVi: "Nghe đánh vần tên chú mèo yêu thích: S - A - M." },
            { id: "L2_5", type: "input", prompt: "5. How many cats has Lucy got?", answer: "3", altAnswers: ["three"], hintVi: "Nghe tổng số con mèo nhà Lucy." }
          ]
        },
        {
          part: 3,
          title: "Part 3: Listen and tick (✓) A, B or C (Trắc nghiệm 3 lựa chọn)",
          instruction: "Xem tranh câu 1–2 (ảnh trên) và câu 3–5 (ảnh dưới), nghe audio và chọn đáp án A, B hoặc C.",
          audioUrl: "audio/test1_L_p3.mp3",
          images: ["images/test1_L_p3a.png", "images/test1_L_p3b.png"],
          fallbackSpeech: "Question 1: Where's Dad's camera? It's under the chair. Answer C. Question 2: What does Tom like? He likes chips and an egg. Answer B. Question 3: What's Jill drawing? She's drawing an orange cat. Answer A. Question 4: What sport does Bill play at school? He plays football and basketball. Answer B. Question 5: Which is Sue's bike? It's the pink bike in front of the white fence. Answer C.",
          questions: [
            { id: "L3_1", prompt: "1. Where's Dad's camera?", options: ["A. On the desk", "B. On the bookcase", "C. Under the chair"], answer: "C", hintVi: "Nghe giới từ chỉ vị trí: on / under." },
            { id: "L3_2", prompt: "2. What does Tom like?", options: ["A. Chicken and rice", "B. Chips and egg", "C. Chips and burger"], answer: "B", hintVi: "Nghe món ăn Tom thích: chips and an egg." },
            { id: "L3_3", prompt: "3. What's Jill drawing?", options: ["A. Orange cat with black stripes", "B. White cat with grey stripes", "C. White cat with orange stripes"], answer: "A", hintVi: "Chú ý màu lông chú mèo." },
            { id: "L3_4", prompt: "4. What sport does Bill play at school?", options: ["A. Hockey and football", "B. Football and basketball", "C. Hockey and basketball"], answer: "B", hintVi: "Nghe hai môn thể thao có bóng." },
            { id: "L3_5", prompt: "5. Which is Sue's bike?", options: ["A. Behind the metal rack", "B. Next to the door", "C. In front of the white fence on the grass"], answer: "C", hintVi: "Chú ý màu xe đạp và vị trí đặt xe." }
          ]
        },
        {
          part: 4,
          title: "Part 4: Listen and choose the colour (Nghe chọn màu sắc & vị trí)",
          instruction: "Nhìn tranh các chú Robot trong phòng khách, nghe audio và chọn ĐÚNG màu sắc cho từng vị trí Robot.",
          audioUrl: "audio/test1_L_p4.mp3",
          image: "images/test1_L_p4.png",
          fallbackSpeech: "Question 1: Colour the robot under the table red. Question 2: Colour the robot under the lamp yellow. Question 3: Colour the robot between the boy and the dog brown. Question 4: Colour the robot behind the sofa pink. Question 5: Colour the robot on the table grey.",
          questions: [
            { id: "L4_1", prompt: "1. Robot **under the table** (dưới bàn)", options: ["A. red", "B. blue", "C. green"], answer: "A", hintVi: "Tìm chú robot nằm dưới gầm bàn giữa phòng." },
            { id: "L4_2", prompt: "2. Robot **under the lamp** (dưới đèn)", options: ["A. purple", "B. yellow", "C. orange"], answer: "B", hintVi: "Tìm chú robot trên kệ sách ngay dưới đèn." },
            { id: "L4_3", prompt: "3. Robot **between the boy and the dog** (giữa cậu bé và chú chó)", options: ["A. black", "B. green", "C. brown"], answer: "C", hintVi: "Chú robot nằm dưới sàn giữa cậu bé và con chó." },
            { id: "L4_4", prompt: "4. Robot **behind the sofa** (sau ghế sofa)", options: ["A. pink", "B. red", "C. blue"], answer: "A", hintVi: "Chú robot ở phía sau ghế sofa gần cửa sổ." },
            { id: "L4_5", prompt: "5. Robot **on the table** (trên mặt bàn)", options: ["A. yellow", "B. grey", "C. white"], answer: "B", hintVi: "Chú robot nhỏ nằm trên mặt bàn." }
          ]
        }
      ]
    },
    readingWriting: {
      parts: [
        {
          part: 1,
          title: "Part 1: Look and read. Put a tick (✓) or a cross (✗)",
          instruction: "Nhìn tranh câu 1 (ảnh trên) và câu 2–5 (ảnh dưới). Chọn ✓ (Đúng) hoặc ✗ (Sai).",
          images: ["images/test1_RW_p1a.png", "images/test1_RW_p1b.png"],
          questions: [
            { id: "RW1_1", type: "tickcross", prompt: "1. This is a fish.", answer: "tick", hintVi: "Tranh vẽ một chú cá vàng." },
            { id: "RW1_2", type: "tickcross", prompt: "2. These are kiwis.", answer: "cross", hintVi: "Tranh vẽ 2 củ khoai tây (potatoes), không phải kiwis." },
            { id: "RW1_3", type: "tickcross", prompt: "3. This is a piano.", answer: "tick", hintVi: "Tranh vẽ đàn piano." },
            { id: "RW1_4", type: "tickcross", prompt: "4. This is a sofa.", answer: "tick", hintVi: "Tranh vẽ ghế sofa." },
            { id: "RW1_5", type: "tickcross", prompt: "5. These are helicopters.", answer: "cross", hintVi: "Tranh vẽ máy bay (planes), không phải trực thăng." }
          ]
        },
        {
          part: 2,
          title: "Part 2: Look and read. Write YES or NO",
          instruction: "Quan sát bức tranh bên dưới và chọn YES (Đúng) hoặc NO (Sai) cho mỗi câu.",
          image: "images/test1_RW_p2.png",
          questions: [
            { id: "RW2_1", type: "yesno", prompt: "1. There are two green frogs.", answer: "yes", hintVi: "Đếm số con ếch màu xanh bên bờ ao." },
            { id: "RW2_2", type: "yesno", prompt: "2. The girl is wearing a green skirt.", answer: "no", hintVi: "Chân váy của bạn gái màu tím (purple), không phải xanh lá." },
            { id: "RW2_3", type: "yesno", prompt: "3. Two ducks are swimming in the water.", answer: "yes", hintVi: "Có 2 chú vịt đang bơi dưới ao." },
            { id: "RW2_4", type: "yesno", prompt: "4. The young boy is catching a ball.", answer: "no", hintVi: "Cậu bé không bắt bóng mà đang nhìn con ếch." },
            { id: "RW2_5", type: "yesno", prompt: "5. There is a spider on some flowers.", answer: "yes", hintVi: "Nhìn kỹ bụi hoa hồng phía trước có con nhện màu đen." }
          ]
        },
        {
          part: 3,
          title: "Part 3: Look at the pictures and letters. Write the words (Sắp xếp chữ cái)",
          instruction: "Nhìn tranh và các chữ cái xáo trộn, gõ đúng từ tiếng Anh.",
          image: "images/test1_RW_p3.png",
          questions: [
            { id: "RW3_1", type: "input", prompt: "1. (e, i, k, t) – Con diều", answer: "kite", hintVi: "4 chữ cái bắt đầu bằng k." },
            { id: "RW3_2", type: "input", prompt: "2. (r, a, n, t, i) – Tàu hỏa", answer: "train", hintVi: "5 chữ cái bắt đầu bằng t." },
            { id: "RW3_3", type: "input", prompt: "3. (r, t, b, o, o) – Người máy", answer: "robot", hintVi: "5 chữ cái bắt đầu bằng r." },
            { id: "RW3_4", type: "input", prompt: "4. (l, y, o, r, r) – Xe tải", answer: "lorry", hintVi: "5 chữ cái (tiếng Anh-Anh của xe tải)." },
            { id: "RW3_5", type: "input", prompt: "5. (c, e, p, l, e, h, i, r, o, t) – Máy bay trực thăng", answer: "helicopter", hintVi: "10 chữ cái bắt đầu bằng h." }
          ]
        },
        {
          part: 4,
          title: "Part 4: Read this. Choose a word from the box (Điền từ từ kho từ)",
          instruction: "Đọc đoạn văn về loài thằn lằn (Lizards) và chọn từ đúng trong kho từ điền vào chỗ trống (1)–(5).",
          image: "images/test1_RW_p4.png",
          wordBank: ["legs (ví dụ)", "tree", "eyes", "swim", "apples", "eggs", "sun", "tail"],
          passage: "Lizards have got four <b>legs</b>, a long <b>(1) _____</b> and two <b>(2) _____</b>. Their babies come from <b>(3) _____</b>. Lizards like sitting in the <b>(4) _____</b> on hot days. They can run and they can <b>(5) _____</b> but they cannot fly.",
          questions: [
            { id: "RW4_1", type: "select", options: ["tree", "eyes", "swim", "apples", "eggs", "sun", "tail"], prompt: "Chỗ trống (1): a long _____", answer: "tail", hintVi: "Bộ phận dài phía sau cơ thể thằn lằn (cái đuôi)." },
            { id: "RW4_2", type: "select", options: ["tree", "eyes", "swim", "apples", "eggs", "sun", "tail"], prompt: "Chỗ trống (2): and two _____", answer: "eyes", hintVi: "Có hai cái gì trên khuôn mặt?" },
            { id: "RW4_3", type: "select", options: ["tree", "eyes", "swim", "apples", "eggs", "sun", "tail"], prompt: "Chỗ trống (3): Their babies come from _____", answer: "eggs", hintVi: "Thằn lằn con nở ra từ..." },
            { id: "RW4_4", type: "select", options: ["tree", "eyes", "swim", "apples", "eggs", "sun", "tail"], prompt: "Chỗ trống (4): sitting in the _____ on hot days", answer: "sun", hintVi: "Phơi mình dưới ánh nắng mặt trời." },
            { id: "RW4_5", type: "select", options: ["tree", "eyes", "swim", "apples", "eggs", "sun", "tail"], prompt: "Chỗ trống (5): They can run and they can _____", answer: "swim", hintVi: "Động từ chỉ hoạt động dưới nước (bơi)." }
          ]
        },
        {
          part: 5,
          title: "Part 5: Look at the pictures and read the questions. Write ONE-word answers",
          instruction: "Nhìn 3 bức tranh câu chuyện trong rừng và trả lời mỗi câu bằng ĐÚNG 1 TỪ.",
          images: ["images/test1_RW_p5a.png", "images/test1_RW_p5b.png"],
          questions: [
            { id: "RW5_1", type: "input", prompt: "1. What colour is the bird? → _____ and blue", answer: "red", hintVi: "Nhìn màu đầu của chú chim đậu trên lưng hà mã." },
            { id: "RW5_2", type: "input", prompt: "2. Which animal is in the water? → the _____", answer: "monkey", hintVi: "Con vật nào nhảy tõm xuống nước ở tranh 2?" },
            { id: "RW5_3", type: "input", prompt: "3. Where is the snake? → in the _____", answer: "tree", hintVi: "Con rắn màu vàng đang quấn ở đâu?" },
            { id: "RW5_4", type: "input", prompt: "4. What has the monkey got? → a _____", answer: "coconut", hintVi: "Chú khỉ đang cầm quả gì ở tranh 3?" },
            { id: "RW5_5", type: "input", prompt: "5. Who is taking a photo? → the _____", answer: "man", hintVi: "Ai đang giơ máy ảnh lên chụp?" }
          ]
        }
      ]
    },
    speaking: {
      parts: [
        {
          part: 1,
          title: "Part 1: Scene Picture & Object Placement (Chỉ đồ vật & đặt thẻ)",
          image: "images/test1_S_scene.png",
          secondaryImage: "images/test1_S_cards.png",
          prompts: [
            {
              id: "S1_1",
              questionHtml: "Hello! Look at this picture. This is a girl's bedroom. **Where's the mirror?** **Where are the books?**",
              speechText: "Hello! Look at this picture. This is a girl's bedroom. Where is the mirror? Where are the books?",
              hintVi: "Bé hãy chỉ vào cái gương (mirror) và những quyển sách (books) trong tranh phòng ngủ rồi nói 'Here it is!' / 'Here are the books!'",
              sampleAnswer: "Here is the mirror (on the wall). Here are the books (on the floor / shelf)."
            },
            {
              id: "S1_2",
              questionHtml: "Look at the object cards. **Which is the chicken?** Put the chicken **between the ball and the robot**.",
              speechText: "Look at the object cards. Which is the chicken? Now put the chicken between the ball and the robot.",
              hintVi: "Tìm thẻ con gà (chicken) và nói vị trí đặt nó ở giữa quả bóng và con robot.",
              sampleAnswer: "This is the chicken. It's between the ball and the robot."
            },
            {
              id: "S1_3",
              questionHtml: "**Which is the lemon?** Put the lemon **next to the lamp**.",
              speechText: "Which is the lemon? Put the lemon next to the lamp.",
              hintVi: "Tìm thẻ quả chanh vàng (lemon) và mô tả đặt cạnh cái đèn (next to the lamp).",
              sampleAnswer: "This is the lemon. It's next to the lamp."
            }
          ]
        },
        {
          part: 2,
          title: "Part 2: Details in the Scene Picture (Hỏi chi tiết tranh)",
          image: "images/test1_S_scene.png",
          prompts: [
            {
              id: "S2_1",
              questionHtml: "Look at the bed. **What's this?** **What colour is it?** **How many dolls are there?**",
              speechText: "Look at the bed. What's this? What colour is it? How many dolls are there?",
              hintVi: "Giám khảo hỏi về búp bê trên giường: Đây là gì? Màu gì? Có mấy con búp bê?",
              sampleAnswer: "It's a doll. It's pink. There are two dolls."
            },
            {
              id: "S2_2",
              questionHtml: "Look at the bird and the girl. **What's the bird doing?** **Tell me about the girl.**",
              speechText: "Look at the bird and the girl. What's the bird doing? Tell me about the girl.",
              hintVi: "Chú chim đang làm gì? (hót - singing). Cô bé đang làm gì? (đọc sách - reading a book).",
              sampleAnswer: "The bird is singing. The girl is reading a book on her bed."
            }
          ]
        },
        {
          part: 3,
          title: "Part 3: Object Cards (Hỏi mở rộng theo thẻ đồ vật)",
          image: "images/test1_S_cards.png",
          prompts: [
            {
              id: "S3_1",
              questionHtml: "Look at the **rubber** card. **What's this?** **Have you got a rubber?** **What colour is it?**",
              speechText: "What's this? Have you got a rubber? What colour is it?",
              hintVi: "Đây là cục tẩy (rubber/eraser). Con có cục tẩy không? Nó màu gì?",
              sampleAnswer: "It's a rubber. Yes, I have. It's white and blue."
            },
            {
              id: "S3_2",
              questionHtml: "Look at the **elephant** card. **Do you like elephants?** **What's your favourite animal?**",
              speechText: "What is this? Do you like elephants? What's your favourite animal?",
              hintVi: "Con có thích voi không? Con vật yêu thích nhất của con là gì?",
              sampleAnswer: "It's an elephant. Yes, I do. My favourite animal is a cat / dog / tiger."
            },
            {
              id: "S3_3",
              questionHtml: "Look at the **football** card. **Do you play football?** **What sport do you play at school?**",
              speechText: "What's this? Do you play football? What sport do you play at school?",
              hintVi: "Con có chơi bóng đá không? Ở trường con chơi môn thể thao nào?",
              sampleAnswer: "It's a football. Yes, I do. I play badminton / basketball at school."
            }
          ]
        },
        {
          part: 4,
          title: "Part 4: Personal Questions (Câu hỏi cá nhân)",
          image: null,
          prompts: [
            {
              id: "S4_1",
              questionHtml: "Now, **how old are you?** **How many brothers and sisters have you got?**",
              speechText: "Now, how old are you? How many brothers and sisters have you got?",
              hintVi: "Con mấy tuổi rồi? Con có mấy anh chị em?",
              sampleAnswer: "I'm eight years old. I've got one sister / I haven't got any brothers or sisters."
            },
            {
              id: "S4_2",
              questionHtml: "**Is your house big or small?** What's your favourite room in your house?",
              speechText: "Is your house big or small? What's your favourite room in your house?",
              hintVi: "Nhà con to hay nhỏ? Con thích phòng nào nhất trong nhà?",
              sampleAnswer: "My house is big. My favourite room is my bedroom. Goodbye!"
            }
          ]
        }
      ]
    }
  },
  {
    id: "MOCK_02",
    name: "Mock Test 02 – Starters Mini Practice (Giọng đọc Anh-Anh AI)",
    subtitle: "Bài thi thử nhanh luyện 4 kỹ năng bằng Web Speech API en-GB (không cần MP3)",
    badge: "Giọng đọc en-GB",
    listening: {
      parts: [
        {
          part: 1,
          title: "Part 1: Listen and choose the character (Nghe chọn nhân vật)",
          instruction: "Bấm nút Nghe (giọng chuẩn Anh-Anh en-GB) và chọn đáp án đúng cho mỗi nhân vật.",
          audioUrl: "",
          image: "",
          fallbackSpeech: "Number 1: Ben is wearing a red T-shirt and blue shorts. Number 2: Anna is eating a big ice cream. Number 3: Dan is riding his green bike. Number 4: May is reading a book under the tree. Number 5: Bill is playing badminton with his sister.",
          questions: [
            { id: "M2_L1_1", prompt: "1. What is **Ben** wearing?", options: ["A. Red T-shirt & blue shorts", "B. Yellow jacket & jeans", "C. Green hat & boots"], answer: "A", hintVi: "Nghe màu áo phông và quần short của Ben." },
            { id: "M2_L1_2", prompt: "2. What is **Anna** eating?", options: ["A. A banana", "B. A big ice cream", "C. A sandwich"], answer: "B", hintVi: "Anna đang ăn một món mát lạnh." },
            { id: "M2_L1_3", prompt: "3. What is **Dan** riding?", options: ["A. A red motorbike", "B. A blue bus", "C. A green bike"], answer: "C", hintVi: "Nghe phương tiện màu xanh lá của Dan." },
            { id: "M2_L1_4", prompt: "4. Where is **May** reading a book?", options: ["A. Under the tree", "B. In the kitchen", "C. On the sofa"], answer: "A", hintVi: "Nghe giới từ under + tên đồ vật." },
            { id: "M2_L1_5", prompt: "5. What sport is **Bill** playing?", options: ["A. Hockey", "B. Badminton", "C. Tennis"], answer: "B", hintVi: "Môn cầu lông trong tiếng Anh là gì?" }
          ]
        },
        {
          part: 2,
          title: "Part 2: Listen and write a name or a number (Đánh vần tên & số)",
          instruction: "Bấm Nghe và gõ tên hoặc số con nghe được.",
          audioUrl: "",
          image: "",
          fallbackSpeech: "Number 1: What is the girl's name? Her name is Grace. G R A C E. Number 2: How old is she? She is nine. Number 3: What is her brother's name? Alex. A L E X. Number 4: What number is their bus? Bus number fifteen. Number 5: How many books are in her bag? Seven books.",
          questions: [
            { id: "M2_L2_1", type: "input", prompt: "1. What is the girl's name?", answer: "Grace", altAnswers: ["grace"], hintVi: "Đánh vần: G - R - A - C - E." },
            { id: "M2_L2_2", type: "input", prompt: "2. How old is she?", answer: "9", altAnswers: ["nine"], hintVi: "Số 9." },
            { id: "M2_L2_3", type: "input", prompt: "3. What is her brother's name?", answer: "Alex", altAnswers: ["alex"], hintVi: "Đánh vần: A - L - E - X." },
            { id: "M2_L2_4", type: "input", prompt: "4. What number is their bus?", answer: "15", altAnswers: ["fifteen"], hintVi: "Số 15." },
            { id: "M2_L2_5", type: "input", prompt: "5. How many books are in her bag?", answer: "7", altAnswers: ["seven"], hintVi: "Số 7." }
          ]
        },
        {
          part: 3,
          title: "Part 3: Listen and choose A, B or C",
          instruction: "Nghe câu hỏi và chọn đáp án đúng A, B hoặc C.",
          audioUrl: "",
          image: "",
          fallbackSpeech: "Number 1: Where is the cat? It is sleeping on the armchair. Number 2: What does Kim want for breakfast? She wants bread and milk. Number 3: What is Hugo's favourite toy? His favourite toy is a yellow kite. Number 4: What is the weather like today? It is sunny and hot. Number 5: Where is the ruler? It is in the pencil case.",
          questions: [
            { id: "M2_L3_1", prompt: "1. Where is the cat?", options: ["A. On the armchair", "B. Under the bed", "C. In the garden"], answer: "A", hintVi: "Nghe tên loại ghế trong phòng khách." },
            { id: "M2_L3_2", prompt: "2. What does Kim want for breakfast?", options: ["A. Pizza and soda", "B. Bread and milk", "C. Chicken and rice"], answer: "B", hintVi: "Bánh mì và sữa." },
            { id: "M2_L3_3", prompt: "3. What is Hugo's favourite toy?", options: ["A. A robot", "B. A skateboard", "C. A yellow kite"], answer: "C", hintVi: "Con diều màu vàng." },
            { id: "M2_L3_4", prompt: "4. What is the weather like today?", options: ["A. Rainy and windy", "B. Sunny and hot", "C. Cloudy"], answer: "B", hintVi: "Trời nắng và nóng." },
            { id: "M2_L3_5", prompt: "5. Where is the ruler?", options: ["A. On the table", "B. Behind the board", "C. In the pencil case"], answer: "C", hintVi: "Trong hộp bút." }
          ]
        },
        {
          part: 4,
          title: "Part 4: Listen and choose the colour",
          instruction: "Nghe và chọn đúng màu sắc cho từng đồ vật.",
          audioUrl: "",
          image: "",
          fallbackSpeech: "Number 1: Colour the hat on the bed purple. Number 2: Colour the ball next to the door orange. Number 3: Colour the guitar on the sofa brown. Number 4: Colour the lamp on the desk green. Number 5: Colour the shoes under the chair black.",
          questions: [
            { id: "M2_L4_1", prompt: "1. The hat on the bed", options: ["A. purple", "B. red", "C. white"], answer: "A", hintVi: "Màu tím." },
            { id: "M2_L4_2", prompt: "2. The ball next to the door", options: ["A. blue", "B. orange", "C. pink"], answer: "B", hintVi: "Màu cam." },
            { id: "M2_L4_3", prompt: "3. The guitar on the sofa", options: ["A. yellow", "B. grey", "C. brown"], answer: "C", hintVi: "Màu nâu." },
            { id: "M2_L4_4", prompt: "4. The lamp on the desk", options: ["A. green", "B. red", "C. black"], answer: "A", hintVi: "Màu xanh lá." },
            { id: "M2_L4_5", prompt: "5. The shoes under the chair", options: ["A. white", "B. black", "C. blue"], answer: "B", hintVi: "Màu đen." }
          ]
        }
      ]
    },
    readingWriting: {
      parts: [
        {
          part: 1,
          title: "Part 1: Tick (✓) or Cross (✗)",
          instruction: "Đọc mô tả và chọn Đúng (✓) hay Sai (✗).",
          questions: [
            { id: "M2_RW1_1", type: "tickcross", prompt: "1. 🍎 This is an apple.", answer: "tick", hintVi: "Quả táo." },
            { id: "M2_RW1_2", type: "tickcross", prompt: "2. 🚲 This is a train.", answer: "cross", hintVi: "Đây là xe đạp (bike)." },
            { id: "M2_RW1_3", type: "tickcross", prompt: "3. 👕 This is a T-shirt.", answer: "tick", hintVi: "Áo phông." },
            { id: "M2_RW1_4", type: "tickcross", prompt: "4. 👓 These are shoes.", answer: "cross", hintVi: "Đây là kính mắt (glasses)." },
            { id: "M2_RW1_5", type: "tickcross", prompt: "5. 🍉 This is a watermelon.", answer: "tick", hintVi: "Quả dưa hấu." }
          ]
        },
        {
          part: 2,
          title: "Part 2: Read and choose YES or NO",
          instruction: "Đọc câu khẳng định về kiến thức Starters và chọn YES hoặc NO.",
          questions: [
            { id: "M2_RW2_1", type: "yesno", prompt: "1. You can wear socks on your feet.", answer: "yes", hintVi: "Tất đi ở bàn chân." },
            { id: "M2_RW2_2", type: "yesno", prompt: "2. A plane can swim in the sea.", answer: "no", hintVi: "Máy bay bay trên trời, không bơi." },
            { id: "M2_RW2_3", type: "yesno", prompt: "3. People sleep in a bedroom.", answer: "yes", hintVi: "Mọi người ngủ trong phòng ngủ." },
            { id: "M2_RW2_4", type: "yesno", prompt: "4. You eat lemonade when you are hungry.", answer: "no", hintVi: "Nước chanh để uống (drink), không phải ăn." },
            { id: "M2_RW2_5", type: "yesno", prompt: "5. A ruler is a school thing.", answer: "yes", hintVi: "Thước kẻ là đồ dùng học tập." }
          ]
        },
        {
          part: 3,
          title: "Part 3: Unscramble the letters (Sắp xếp chữ cái)",
          instruction: "Sắp xếp các chữ cái thành từ tiếng Anh đúng.",
          questions: [
            { id: "M2_RW3_1", type: "input", prompt: "1. (o, o, b, k) – Quyển sách", answer: "book", hintVi: "4 chữ cái." },
            { id: "M2_RW3_2", type: "input", prompt: "2. (a, c, k, e) – Bánh ngọt", answer: "cake", hintVi: "4 chữ cái." },
            { id: "M2_RW3_3", type: "input", prompt: "3. (s, h, i, p) – Tàu thủy", answer: "ship", hintVi: "4 chữ cái." },
            { id: "M2_RW3_4", type: "input", prompt: "4. (d, r, e, s, s) – Váy liền", answer: "dress", hintVi: "5 chữ cái." },
            { id: "M2_RW3_5", type: "input", prompt: "5. (a, p, p, l, e) – Quả táo", answer: "apple", hintVi: "5 chữ cái." }
          ]
        },
        {
          part: 4,
          title: "Part 4: Fill in the blanks from the word bank",
          instruction: "Chọn từ đúng điền vào đoạn văn về Trường học (My School).",
          wordBank: ["classroom", "teacher", "pencil", "books", "playground", "banana"],
          passage: "I love my school. I sit at a desk in my <b>(1) _____</b>. My <b>(2) _____</b> writes words on the board. I write in my notebook with a <b>(3) _____</b> and read many <b>(4) _____</b>. At break time, I run with my friends in the <b>(5) _____</b>.",
          questions: [
            { id: "M2_RW4_1", type: "select", options: ["classroom", "teacher", "pencil", "books", "playground", "banana"], prompt: "Chỗ trống (1)", answer: "classroom", hintVi: "Phòng học." },
            { id: "M2_RW4_2", type: "select", options: ["classroom", "teacher", "pencil", "books", "playground", "banana"], prompt: "Chỗ trống (2)", answer: "teacher", hintVi: "Giáo viên." },
            { id: "M2_RW4_3", type: "select", options: ["classroom", "teacher", "pencil", "books", "playground", "banana"], prompt: "Chỗ trống (3)", answer: "pencil", hintVi: "Bút chì." },
            { id: "M2_RW4_4", type: "select", options: ["classroom", "teacher", "pencil", "books", "playground", "banana"], prompt: "Chỗ trống (4)", answer: "books", hintVi: "Những quyển sách." },
            { id: "M2_RW4_5", type: "select", options: ["classroom", "teacher", "pencil", "books", "playground", "banana"], prompt: "Chỗ trống (5)", answer: "playground", hintVi: "Sân chơi." }
          ]
        },
        {
          part: 5,
          title: "Part 5: Write ONE-word answers",
          instruction: "Trả lời ngắn bằng ĐÚNG 1 TỪ.",
          questions: [
            { id: "M2_RW5_1", type: "input", prompt: "1. What do you wear on your head when it is sunny? → a _____", answer: "hat", altAnswers: ["cap"], hintVi: "Cái mũ (3 chữ cái)." },
            { id: "M2_RW5_2", type: "input", prompt: "2. What colour is a banana? → _____", answer: "yellow", hintVi: "Màu vàng." },
            { id: "M2_RW5_3", type: "input", prompt: "3. Where do you cook dinner? → in the _____", answer: "kitchen", hintVi: "Nhà bếp." },
            { id: "M2_RW5_4", type: "input", prompt: "4. How many eyes have you got? → _____", answer: "two", altAnswers: ["2"], hintVi: "Hai (two)." },
            { id: "M2_RW5_5", type: "input", prompt: "5. What shines in the sky during the day? → the _____", answer: "sun", hintVi: "Mặt trời." }
          ]
        }
      ]
    },
    speaking: {
      parts: [
        {
          part: 1,
          title: "Part 1: Greetings & Warm-up",
          prompts: [
            {
              id: "M2_S1_1",
              questionHtml: "Hello! **What's your name?** **How are you today?**",
              speechText: "Hello! What's your name? How are you today?",
              hintVi: "Chào giám khảo, giới thiệu tên con và cảm xúc hôm nay.",
              sampleAnswer: "Hello! My name is Minh. I'm happy / great today!"
            }
          ]
        },
        {
          part: 2,
          title: "Part 2: Describing Your Clothes",
          prompts: [
            {
              id: "M2_S2_1",
              questionHtml: "**What are you wearing today?** **What's your favourite colour?**",
              speechText: "What are you wearing today? What's your favourite colour?",
              hintVi: "Kể tên quần áo con đang mặc và màu yêu thích.",
              sampleAnswer: "I'm wearing a blue T-shirt and black shorts. My favourite colour is green."
            }
          ]
        },
        {
          part: 3,
          title: "Part 3: Food & Hobbies",
          prompts: [
            {
              id: "M2_S3_1",
              questionHtml: "**What's your favourite food?** **Can you swim or ride a bike?**",
              speechText: "What's your favourite food? Can you swim or ride a bike?",
              hintVi: "Kể món ăn yêu thích và con có biết bơi / đi xe đạp không.",
              sampleAnswer: "My favourite food is pizza. Yes, I can ride a bike!"
            }
          ]
        },
        {
          part: 4,
          title: "Part 4: School & Family",
          prompts: [
            {
              id: "M2_S4_1",
              questionHtml: "**Who do you play with at school?** **How do you go to school?**",
              speechText: "Who do you play with at school? How do you go to school?",
              hintVi: "Con chơi với ai ở trường? Con đi học bằng phương tiện gì?",
              sampleAnswer: "I play with my friends at school. I go to school by motorbike / car."
            }
          ]
        }
      ]
    }
  }
];
