/**
 * Dữ liệu Phòng thi ảo 4 kỹ năng – Chuẩn 15 Khiên Cambridge Pre A1 Starters
 * Nâng cấp:
 * - Hình minh họa Vector SVG nền sáng, ít nhiễu (Part 1 nối dây trực tiếp, Part 4 tô màu trực tiếp)
 * - Cắt lẻ từng câu script kèm từ khóa in đậm (**tên riêng**, **vị trí**, **V-ing**, **màu sắc**)
 *   để bé bấm [▶ Nghe câu N] (0.75x / 1x) + [👁 Hiện chữ] + chấm đúng/sai ngay từng câu!
 */
window.DEFAULT_MOCK_TESTS = [
  {
    id: "MOCK_01",
    series: "Mock Tests & Final Test (Collins + PLUS)",
    seriesKey: "mock",
    name: "Mock Test 01 – Collins Pre A1 Starters (Test 1)",
    subtitle: "Đề chuẩn tương tác SVG (Nối dây + Tô màu) • Cắt lẻ từng câu nghe & Hiện chữ",
    badge: "SVG Tương tác + MP3",
    listening: {
      parts: [
        {
          part: 1,
          title: "Part 1: Listen and draw lines (Bấm nối dây Tên nhân vật vào tranh SVG)",
          instruction: "Bấm [▶ Nghe câu 1..5], rồi bấm chọn Tên nhân vật và bấm vào đúng người trong tranh SVG để nối dây!",
          audioUrl: "audio/test1_L_p1.mp3",
          fallbackSpeech: "Look at the birthday party picture. Alice is the girl with blonde hair sitting next to the birthday cake. Mark is the boy with glasses sitting on a stool drinking orange juice. Hugo is the boy in a blue T-shirt standing near the wall holding a phone. Grace is the woman with glasses holding the birthday cake. Nick is the boy with a blue party hat eating a piece of cake.",
          svgPart1: {
            title: "Birthday Party Scene (Mock Test 01)",
            theme: "party",
            names: [
              { id: "Alice", label: "Alice" },
              { id: "Eva", label: "Eva" },
              { id: "Matt", label: "Matt" },
              { id: "Nick", label: "Nick" },
              { id: "Hugo", label: "Hugo" },
              { id: "Grace", label: "Grace" },
              { id: "Mark", label: "Mark" }
            ],
            targets: [
              { id: "L1_EX", x: 115, y: 215, color: "#ec4899", emoji: "📷", shortLabel: "Cầm máy ảnh", isExample: true, exampleName: "Eva" },
              { id: "L1_1", x: 460, y: 205, color: "#f472b6", emoji: "🎀", shortLabel: "Tóc vàng cạnh bánh" },
              { id: "L1_2", x: 640, y: 270, color: "#ef4444", emoji: "🧃", shortLabel: "Đeo kính uống cam" },
              { id: "L1_3", x: 225, y: 155, color: "#3b82f6", emoji: "📱", shortLabel: "Áo xanh cầm ĐT" },
              { id: "L1_4", x: 340, y: 190, color: "#f59e0b", emoji: "🎂", shortLabel: "Bưng bánh sinh nhật" },
              { id: "L1_5", x: 565, y: 215, color: "#0ea5e9", emoji: "🍰", shortLabel: "Mũ xanh đang ăn" }
            ]
          },
          questions: [
            {
              id: "L1_1", type: "svg_match",
              prompt: "Câu 1: Nối tên với **cô bé tóc vàng ngồi cạnh bánh sinh nhật**",
              script: "**Alice** is the girl with blonde hair **sitting next to** the birthday cake.",
              answer: "Alice",
              hintVi: "Nghe tên bạn gái tóc vàng đang ngồi cạnh bánh."
            },
            {
              id: "L1_2", type: "svg_match",
              prompt: "Câu 2: Nối tên với **cậu bé đeo kính đang uống nước cam**",
              script: "**Mark** is the boy with glasses **sitting on** a stool and **drinking** orange juice.",
              answer: "Mark",
              hintVi: "Chú ý chi tiết đeo kính (glasses) và drinking orange juice."
            },
            {
              id: "L1_3", type: "svg_match",
              prompt: "Câu 3: Nối tên với **cậu bé áo xanh đứng cạnh tường cầm điện thoại**",
              script: "**Hugo** is the boy in a **blue** T-shirt **standing near** the wall and **holding** a phone.",
              answer: "Hugo",
              hintVi: "Hugo đứng gần tường, mặc áo xanh cầm điện thoại."
            },
            {
              id: "L1_4", type: "svg_match",
              prompt: "Câu 4: Nối tên với **người phụ nữ đeo kính đang bưng bánh sinh nhật**",
              script: "**Grace** is the woman with glasses **holding** the big birthday cake.",
              answer: "Grace",
              hintVi: "Grace đang bưng chiếc bánh sinh nhật (holding the cake)."
            },
            {
              id: "L1_5", type: "svg_match",
              prompt: "Câu 5: Nối tên với **cậu bé đội mũ xanh đang ăn bánh**",
              script: "**Nick** is the boy wearing a **blue** party hat and **eating** cake.",
              answer: "Nick",
              hintVi: "Nick đội mũ tiệc màu xanh dương và đang ăn (eating)."
            }
          ]
        },
        {
          part: 2,
          title: "Part 2: Listen and write a name or a number (Nghe đánh vần từng câu)",
          instruction: "Bấm [▶ Nghe câu 1..5] để nghe từng câu riêng lẻ, gõ ĐÚNG 1 tên riêng hoặc 1 con số.",
          audioUrl: "audio/test1_L_p2.mp3",
          fallbackSpeech: "Question 1: How many sisters has Tom got? He has got one sister. Question 2: What is Lucy's sister's name? Her name is Pat. P A T. Question 3: How old is Lucy's cat? It is twelve years old. Question 4: What is Lucy's favourite cat's name? Sam. S A M. Question 5: How many cats has Lucy got? She has got three cats.",
          questions: [
            { id: "L2_1", type: "input", prompt: "Câu 1: How many sisters has **Tom** got?", script: "How many sisters has **Tom** got? He has got **one** sister.", answer: "1", altAnswers: ["one"], hintVi: "Nghe số lượng chị/em gái của Tom (1)." },
            { id: "L2_2", type: "input", prompt: "Câu 2: What's **Lucy's sister's** name?", script: "What is Lucy's sister's name? Her name is **Pat**. **P - A - T**.", answer: "Pat", altAnswers: ["pat"], hintVi: "Đánh vần 3 chữ cái: P - A - T." },
            { id: "L2_3", type: "input", prompt: "Câu 3: How old is **Lucy's cat**?", script: "How old is Lucy's cat? It is **twelve** years old. **12**.", answer: "12", altAnswers: ["twelve"], hintVi: "Số tuổi của con mèo (12)." },
            { id: "L2_4", type: "input", prompt: "Câu 4: What's **Lucy's favourite cat's** name?", script: "What is Lucy's favourite cat's name? It is **Sam**. **S - A - M**.", answer: "Sam", altAnswers: ["sam"], hintVi: "Đánh vần tên chú mèo yêu thích: S - A - M." },
            { id: "L2_5", type: "input", prompt: "Câu 5: How many cats has **Lucy** got?", script: "How many cats has Lucy got? She has got **three** cats.", answer: "3", altAnswers: ["three"], hintVi: "Tổng số con mèo nhà Lucy (3)." }
          ]
        },
        {
          part: 3,
          title: "Part 3: Listen and choose A, B or C (Trắc nghiệm 3 lựa chọn)",
          instruction: "Bấm [▶ Nghe câu 1..5] và chọn đáp án đúng A, B hoặc C. Chấm xanh/đỏ ngay từng câu!",
          audioUrl: "audio/test1_L_p3.mp3",
          fallbackSpeech: "Question 1: Where's Dad's camera? It's under the chair. Question 2: What does Tom like? He likes chips and an egg. Question 3: What's Jill drawing? She's drawing an orange cat. Question 4: What sport does Bill play at school? He plays football and basketball. Question 5: Which is Sue's bike? It's the pink bike in front of the white fence.",
          questions: [
            { id: "L3_1", prompt: "Câu 1: Where's **Dad's camera**? 📷", script: "Where is Dad's camera? Look, it is **under the chair**!", options: ["A. On the desk (Trên bàn)", "B. On the bookcase (Trên tủ sách)", "C. Under the chair (Dưới ghế)"], answer: "C", hintVi: "Nghe giới từ chỉ vị trí: under the chair." },
            { id: "L3_2", prompt: "Câu 2: What does **Tom** like? 🍽️", script: "What does **Tom** like for lunch? He likes **chips and an egg**.", options: ["A. 🍗 Chicken and rice", "B. 🍟🥚 Chips and an egg", "C. 🍟🍔 Chips and a burger"], answer: "B", hintVi: "Nghe 2 món: chips and an egg." },
            { id: "L3_3", prompt: "Câu 3: What's **Jill** drawing? 🎨", script: "What is **Jill** **drawing**? She is drawing an **orange** cat with **black** stripes.", options: ["A. 🟠 Con mèo màu cam vằn đen", "B. ⚪ Con mèo trắng vằn xám", "C. ⚪ Con mèo trắng vằn cam"], answer: "A", hintVi: "Nghe màu lông chú mèo: orange cat." },
            { id: "L3_4", prompt: "Câu 4: What sport does **Bill** play at school? ⚽", script: "What sport does **Bill** play at school? He plays **football** and **basketball**.", options: ["A. 🏑⚽ Hockey & Football", "B. ⚽🏀 Football & Basketball", "C. 🏑🏀 Hockey & Basketball"], answer: "B", hintVi: "Nghe 2 môn có chữ 'ball': football & basketball." },
            { id: "L3_5", prompt: "Câu 5: Which is **Sue's bike**? 🚲", script: "Which is **Sue's** bike? It is the **pink** bike **in front of** the white fence.", options: ["A. Sau giá để xe", "B. Cạnh cửa ra vào", "C. Xe màu hồng phía trước hàng rào trắng"], answer: "C", hintVi: "Nghe màu hồng (pink) và vị trí in front of." }
          ]
        },
        {
          part: 4,
          title: "Part 4: Listen and colour (Tô màu trực tiếp trên hình vẽ nét đen SVG)",
          instruction: "Bấm [▶ Nghe câu 1..5], chọn màu ở bảng màu bên dưới rồi bấm trực tiếp vào đúng chú Robot trong tranh SVG!",
          audioUrl: "audio/test1_L_p4.mp3",
          fallbackSpeech: "Question 1: Colour the robot under the table red. Question 2: Colour the robot under the lamp yellow. Question 3: Colour the robot between the boy and the dog brown. Question 4: Colour the robot behind the sofa pink. Question 5: Colour the robot on the table grey.",
          svgPart4: {
            title: "Living Room Robots Colouring (Mock Test 01)",
            items: [
              { id: "L4_EX", x: 70, y: 280, label: "next to boy", isExample: true, exampleColor: "orange" },
              { id: "L4_1", x: 380, y: 265, label: "under the table" },
              { id: "L4_2", x: 625, y: 155, label: "under the lamp" },
              { id: "L4_3", x: 232, y: 320, label: "between boy & dog" },
              { id: "L4_4", x: 145, y: 88, label: "behind the sofa" },
              { id: "L4_5", x: 380, y: 145, label: "on the table" }
            ]
          },
          questions: [
            { id: "L4_1", type: "svg_colour", prompt: "Câu 1: Tô màu chú Robot **under the table** (dưới bàn)", script: "Find the robot **under the table**. Colour it **red**.", answer: "red", hintVi: "Dưới bàn → màu đỏ (red)." },
            { id: "L4_2", type: "svg_colour", prompt: "Câu 2: Tô màu chú Robot **under the lamp** (dưới đèn)", script: "Look at the robot **under the lamp**. Colour it **yellow**.", answer: "yellow", hintVi: "Dưới đèn → màu vàng (yellow)." },
            { id: "L4_3", type: "svg_colour", prompt: "Câu 3: Tô màu chú Robot **between the boy and the dog** (giữa cậu bé & chó)", script: "There is a robot **between the boy and the dog**. Colour it **brown**.", answer: "brown", hintVi: "Giữa cậu bé và chó → màu nâu (brown)." },
            { id: "L4_4", type: "svg_colour", prompt: "Câu 4: Tô màu chú Robot **behind the sofa** (sau ghế sofa)", script: "Can you see the robot **behind the sofa**? Colour it **pink**.", answer: "pink", hintVi: "Đằng sau sofa → màu hồng (pink)." },
            { id: "L4_5", type: "svg_colour", prompt: "Câu 5: Tô màu chú Robot **on the table** (trên mặt bàn)", script: "Now colour the robot **on the table** **grey**.", answer: "grey", hintVi: "Trên mặt bàn → màu xám (grey)." }
          ]
        }
      ]
    },
    readingWriting: {
      parts: [
        {
          part: 1,
          title: "Part 1: Look and read. Put a tick (✓) or a cross (✗)",
          instruction: "Nhìn biểu tượng rõ nét và chọn ✓ (Đúng) hoặc ✗ (Sai).",
          rwBanner: { title: "Nhận diện từ vựng số ít (This is) & số nhiều (These are)", icons: ["🐟", "🥔", "🎹", "🛋️", "✈️"] },
          questions: [
            { id: "RW1_1", type: "tickcross", prompt: "1. 🐟 This is a fish.", answer: "tick", hintVi: "Hình vẽ 1 con cá (fish)." },
            { id: "RW1_2", type: "tickcross", prompt: "2. 🥔🥔 These are kiwis.", answer: "cross", hintVi: "Hình vẽ 2 củ khoai tây (potatoes), không phải kiwis." },
            { id: "RW1_3", type: "tickcross", prompt: "3. 🎹 This is a piano.", answer: "tick", hintVi: "Hình vẽ cây đàn piano." },
            { id: "RW1_4", type: "tickcross", prompt: "4. 🛋️ This is a sofa.", answer: "tick", hintVi: "Hình vẽ ghế sofa." },
            { id: "RW1_5", type: "tickcross", prompt: "5. ✈️✈️ These are helicopters.", answer: "cross", hintVi: "Hình vẽ máy bay (planes), không phải trực thăng." }
          ]
        },
        {
          part: 2,
          title: "Part 2: Look and read. Write YES or NO",
          instruction: "Quan sát mô tả bức tranh bên bờ ao (2 con ếch xanh, 2 chú vịt đang bơi, bạn gái mặc váy tím đeo túi, cậu bé nhìn ếch, 1 con nhện trên hoa) và chọn YES hoặc NO.",
          rwBanner: { title: "Bối cảnh bờ ao: 🐸🐸 • 🦆🦆 đang bơi • 👧 váy tím • 👦 nhìn ếch • 🕷️ trên hoa 🌸", icons: ["🐸", "🦆", "👧", "👦", "🕷️"] },
          questions: [
            { id: "RW2_1", type: "yesno", prompt: "1. There are two green frogs.", answer: "yes", hintVi: "Có 2 con ếch màu xanh bên bờ ao." },
            { id: "RW2_2", type: "yesno", prompt: "2. The girl is wearing a green skirt.", answer: "no", hintVi: "Chân váy của bạn gái màu tím (purple), không phải green." },
            { id: "RW2_3", type: "yesno", prompt: "3. Two ducks are swimming in the water.", answer: "yes", hintVi: "2 chú vịt đang bơi (are swimming) dưới ao." },
            { id: "RW2_4", type: "yesno", prompt: "4. The young boy is catching a ball.", answer: "no", hintVi: "Cậu bé đang nhìn con ếch, không bắt bóng." },
            { id: "RW2_5", type: "yesno", prompt: "5. There is a spider on some flowers.", answer: "yes", hintVi: "Có 1 con nhện đậu trên bụi hoa." }
          ]
        },
        {
          part: 3,
          title: "Part 3: Spelling – Sắp xếp chữ cái thành từ đúng",
          instruction: "Nhìn biểu tượng & các chữ cái xáo trộn, gõ đúng từ tiếng Anh.",
          rwBanner: { title: "Luyện chính tả nhóm Đồ chơi & Phương tiện", icons: ["🪁", "🚂", "🤖", "🚚", "🚁"] },
          questions: [
            { id: "RW3_1", type: "input", prompt: "1. 🪁 (e, i, k, t) – Con diều", answer: "kite", hintVi: "4 chữ cái bắt đầu bằng k." },
            { id: "RW3_2", type: "input", prompt: "2. 🚂 (r, a, n, t, i) – Tàu hỏa", answer: "train", hintVi: "5 chữ cái bắt đầu bằng t." },
            { id: "RW3_3", type: "input", prompt: "3. 🤖 (r, t, b, o, o) – Người máy", answer: "robot", hintVi: "5 chữ cái bắt đầu bằng r." },
            { id: "RW3_4", type: "input", prompt: "4. 🚚 (l, y, o, r, r) – Xe tải", answer: "lorry", hintVi: "5 chữ cái (tiếng Anh-Anh của xe tải)." },
            { id: "RW3_5", type: "input", prompt: "5. 🚁 (c, e, p, l, e, h, i, r, o, t) – Máy bay trực thăng", answer: "helicopter", hintVi: "10 chữ cái bắt đầu bằng h." }
          ]
        },
        {
          part: 4,
          title: "Part 4: Read this. Choose a word from the box (Điền từ từ kho từ)",
          instruction: "Đọc đoạn văn về loài thằn lằn (Lizards) và chọn từ đúng trong kho từ điền vào chỗ trống (1)–(5).",
          rwBanner: { title: "Đoạn văn đọc hiểu: Lizards (Loài thằn lằn)", icons: ["🦎", "🥚", "☀️", "👀", "🏊"] },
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
          title: "Part 5: Story Pictures – Trả lời ĐÚNG 1 TỪ",
          instruction: "Đọc tóm tắt câu chuyện 3 khung tranh trong rừng và trả lời mỗi câu bằng ĐÚNG 1 TỪ.",
          rwBanner: { title: "Câu chuyện trong rừng: 🦜 Chim đỏ-xanh trên lưng hà mã • 🐍 Rắn trên cây • 🐒 Khỉ nhảy xuống nước cầm dừa 🥥 • 🧔 Chú chụp ảnh 📸", icons: ["🦜", "🐍", "🐒", "🥥", "📸"] },
          questions: [
            { id: "RW5_1", type: "input", prompt: "1. What colour is the bird? → _____ and blue", answer: "red", hintVi: "Đầu chú chim có màu đỏ (red)." },
            { id: "RW5_2", type: "input", prompt: "2. Which animal is in the water? → the _____", answer: "monkey", hintVi: "Chú khỉ nhảy xuống nước." },
            { id: "RW5_3", type: "input", prompt: "3. Where is the snake? → in the _____", answer: "tree", hintVi: "Con rắn ở trên cái cây (tree)." },
            { id: "RW5_4", type: "input", prompt: "4. What has the monkey got? → a _____", answer: "coconut", hintVi: "Quả dừa (coconut)." },
            { id: "RW5_5", type: "input", prompt: "5. Who is taking a photo? → the _____", answer: "man", hintVi: "Người đàn ông (man)." }
          ]
        }
      ]
    },
    speaking: {
      parts: [
        {
          part: 1,
          title: "Part 1: Scene Picture & Object Placement (Chỉ đồ vật & đặt thẻ)",
          prompts: [
            {
              id: "S1_1",
              questionHtml: "Hello! Look at the bedroom picture. **Where's the mirror?** **Where are the books?**",
              speechText: "Hello! Look at the bedroom picture. Where is the mirror? Where are the books?",
              hintVi: "Bé chỉ vào cái gương (mirror) và những quyển sách (books) rồi nói 'Here it is!' / 'On the wall / on the floor'.",
              sampleAnswer: "Here is the mirror. It's on the wall. The books are on the shelf."
            },
            {
              id: "S1_2",
              questionHtml: "**Which is the chicken?** Put the chicken **between the ball and the robot**.",
              speechText: "Which is the chicken? Put the chicken between the ball and the robot.",
              hintVi: "Tìm thẻ con gà (chicken) và nói vị trí ở giữa bóng và robot.",
              sampleAnswer: "This is the chicken. It's between the ball and the robot."
            }
          ]
        },
        {
          part: 2,
          title: "Part 2: Details in the Scene Picture (Chi tiết tranh)",
          prompts: [
            {
              id: "S2_1",
              questionHtml: "**What's this?** **What colour is it?** **How many dolls are there?**",
              speechText: "What's this? What colour is it? How many dolls are there?",
              hintVi: "Búp bê trên giường: Đây là gì? Màu gì? Có mấy con?",
              sampleAnswer: "It's a doll. It's pink. There are two dolls."
            },
            {
              id: "S2_2",
              questionHtml: "**What's the bird doing?** **Tell me about the girl.**",
              speechText: "What's the bird doing? Tell me about the girl.",
              hintVi: "Chú chim đang hót (singing). Cô bé đang đọc sách (reading a book).",
              sampleAnswer: "The bird is singing. The girl is reading a book."
            }
          ]
        },
        {
          part: 3,
          title: "Part 3: Object Cards (Thẻ đồ vật)",
          prompts: [
            {
              id: "S3_1",
              questionHtml: "Look at the **rubber** card. **What's this?** **Have you got a rubber?** **What colour is it?**",
              speechText: "What's this? Have you got a rubber? What colour is it?",
              hintVi: "Cục tẩy (rubber). Con có không? Màu gì?",
              sampleAnswer: "It's a rubber. Yes, I have. It's white."
            },
            {
              id: "S3_2",
              questionHtml: "Look at the **football** card. **Do you like football?** **What sport do you play?**",
              speechText: "Do you like football? What sport do you play?",
              hintVi: "Con có thích bóng đá không? Con chơi môn thể thao nào?",
              sampleAnswer: "Yes, I do. I play badminton at school."
            }
          ]
        },
        {
          part: 4,
          title: "Part 4: Personal Questions (Câu hỏi cá nhân)",
          prompts: [
            {
              id: "S4_1",
              questionHtml: "**How old are you?** **How many brothers and sisters have you got?**",
              speechText: "How old are you? How many brothers and sisters have you got?",
              hintVi: "Con mấy tuổi? Có mấy anh chị em?",
              sampleAnswer: "I'm eight years old. I've got one sister."
            }
          ]
        }
      ]
    }
  }
];
