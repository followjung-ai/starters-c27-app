/**
 * 4 ĐIỂM NGỮ PHÁP CỐT LÕI PRE A1 STARTERS (đã tách riêng prompt_vi & audio_text_en thuần tiếng Anh)
 */
window.CORE_GRAMMAR = {
  plurals: {
    id: "plurals",
    title: "1. Danh từ số ít / số nhiều (a/an, -s/-es)",
    short: "a/an & Số nhiều",
    icon: "🔢",
    rule: "Dùng 'an' trước nguyên âm (a, e, i, o, u), dùng 'a' trước phụ âm. Từ 2 vật trở lên thêm -s/-es (foot→feet, tooth→teeth, child→children).",
    questions: [
      { id: "G1_1", easy: true, prompt_vi: "Chọn từ đúng điền vào chỗ trống: This is ___ apple.", audio_text_en: "This is an apple.", options: ["a", "an", "two", "some"], answer: "an", vi: "'apple' bắt đầu bằng nguyên âm 'a' → dùng 'an'." },
      { id: "G1_2", easy: true, prompt_vi: "Chọn từ đúng: This is ___ book.", audio_text_en: "This is a book.", options: ["a", "an", "three", "are"], answer: "a", vi: "'book' bắt đầu bằng phụ âm 'b' → dùng 'a'." },
      { id: "G1_3", easy: false, prompt_vi: "Chọn dạng số nhiều đúng: There are two ___.", audio_text_en: "There are two cats.", options: ["cat", "cats", "a cat", "an cat"], answer: "cats", vi: "2 con mèo → thêm -s: cats." },
      { id: "G1_4", easy: false, prompt_vi: "Chọn từ đúng: It is ___ elephant.", audio_text_en: "It is an elephant.", options: ["a", "an", "two", "many"], answer: "an", vi: "'elephant' bắt đầu bằng 'e' → dùng 'an'." },
      { id: "G1_5", easy: false, prompt_vi: "Số nhiều của 'bus' là gì? → Three ___.", audio_text_en: "Three buses.", options: ["bus", "buss", "buses", "a bus"], answer: "buses", vi: "Từ tận cùng bằng -s thêm -es: buses." },
      { id: "G1_6", easy: false, prompt_vi: "Số nhiều của 'child' (đứa trẻ) là gì?", audio_text_en: "Two children.", options: ["childs", "children", "childes", "a child"], answer: "children", vi: "Số nhiều bất quy tắc: child → children." },
      { id: "G1_7", easy: false, prompt_vi: "Số nhiều của 'foot' (bàn chân) là gì?", audio_text_en: "Two feet.", options: ["foots", "feets", "feet", "footes"], answer: "feet", vi: "Số nhiều bất quy tắc: foot → feet." },
      { id: "G1_8", easy: true, prompt_vi: "Chọn từ đúng: I have got ___ orange.", audio_text_en: "I have got an orange.", options: ["a", "an", "two", "three"], answer: "an", vi: "'orange' bắt đầu bằng 'o' → dùng 'an'." }
    ]
  },
  prepositions: {
    id: "prepositions",
    title: "2. Giới từ chỉ vị trí (in, on, under, next to, behind, in front of, between)",
    short: "Giới từ vị trí",
    icon: "📍",
    rule: "in (trong), on (trên), under (dưới), next to (bên cạnh), behind (đằng sau), in front of (phía trước), between (ở giữa 2 vật).",
    questions: [
      { id: "G2_1", easy: true, prompt_vi: "Quả bóng nằm TRÊN bàn: The ball is ___ the table.", audio_text_en: "The ball is on the table.", options: ["on", "under", "in", "behind"], answer: "on", vi: "on = ở trên bề mặt." },
      { id: "G2_2", easy: true, prompt_vi: "Con mèo nằm DƯỚI gầm giường: The cat is ___ the bed.", audio_text_en: "The cat is under the bed.", options: ["on", "under", "between", "in front of"], answer: "under", vi: "under = ở bên dưới." },
      { id: "G2_3", easy: false, prompt_vi: "Cây bút ở TRONG hộp bút: The pencil is ___ the pencil case.", audio_text_en: "The pencil is in the pencil case.", options: ["in", "on", "behind", "between"], answer: "in", vi: "in = ở bên trong." },
      { id: "G2_4", easy: false, prompt_vi: "Chú robot ở GIỮA quả bóng và con chó: The robot is ___ the ball and the dog.", audio_text_en: "The robot is between the ball and the dog.", options: ["next to", "behind", "between", "under"], answer: "between", vi: "between A and B = ở giữa A và B." },
      { id: "G2_5", easy: false, prompt_vi: "Cái đèn ở BÊN CẠNH giường: The lamp is ___ the bed.", audio_text_en: "The lamp is next to the bed.", options: ["in", "next to", "under", "between"], answer: "next to", vi: "next to = ở bên cạnh." },
      { id: "G2_6", easy: false, prompt_vi: "Cậu bé trốn ĐẰNG SAU ghế sofa: The boy is ___ the sofa.", audio_text_en: "The boy is behind the sofa.", options: ["on", "in", "behind", "between"], answer: "behind", vi: "behind = ở đằng sau." },
      { id: "G2_7", easy: false, prompt_vi: "Chiếc xe đạp ở PHÍA TRƯỚC hàng rào: The bike is ___ the fence.", audio_text_en: "The bike is in front of the fence.", options: ["in front of", "in", "under", "between"], answer: "in front of", vi: "in front of = ở phía trước." }
    ]
  },
  present_continuous: {
    id: "present_continuous",
    title: "3. Hiện tại tiếp diễn (is/are + V-ing)",
    short: "is/are + V-ing",
    icon: "🏃",
    rule: "Mô tả hành động đang diễn ra trong tranh: Số ít dùng 'is + V-ing', số nhiều dùng 'are + V-ing'.",
    questions: [
      { id: "G3_1", easy: true, prompt_vi: "Cô bé đang đọc sách: The girl ___ reading a book.", audio_text_en: "The girl is reading a book.", options: ["is", "are", "am", "be"], answer: "is", vi: "Chủ ngữ số ít (The girl) → dùng 'is'." },
      { id: "G3_2", easy: false, prompt_vi: "Hai chú vịt đang bơi: Two ducks ___ swimming in the water.", audio_text_en: "Two ducks are swimming in the water.", options: ["is", "are", "am", "a"], answer: "are", vi: "Chủ ngữ số nhiều (Two ducks) → dùng 'are'." },
      { id: "G3_3", easy: false, prompt_vi: "Chú chim đang hót: The bird is ___.", audio_text_en: "The bird is singing.", options: ["sing", "singing", "sings", "to sing"], answer: "singing", vi: "Sau 'is' dùng động từ thêm -ing: singing." },
      { id: "G3_4", easy: false, prompt_vi: "Cậu bé đang ăn kem: The boy is ___ an ice cream.", audio_text_en: "The boy is eating an ice cream.", options: ["eat", "eats", "eating", "ate"], answer: "eating", vi: "Hiện tại tiếp diễn: is + eating." },
      { id: "G3_5", easy: false, prompt_vi: "Các bạn nhỏ đang chơi bóng đá: The children ___ playing football.", audio_text_en: "The children are playing football.", options: ["is", "are", "am", "has"], answer: "are", vi: "'children' là số nhiều → dùng 'are'." },
      { id: "G3_6", easy: false, prompt_vi: "Người đàn ông đang chụp ảnh: The man is ___ a photo.", audio_text_en: "The man is taking a photo.", options: ["take", "takes", "taking", "took"], answer: "taking", vi: "take → bỏ e thêm -ing: taking." }
    ]
  },
  short_qa: {
    id: "short_qa",
    title: "4. Câu hỏi ngắn & Trả lời 1–3 từ (What colour, How many, Where, Do you like)",
    short: "Hỏi-Đáp ngắn",
    icon: "💬",
    rule: "What colour...? (màu gì), How many...? (có mấy), Where...? (ở đâu), Do you like...? (Yes, I do / No, I don't).",
    questions: [
      { id: "G4_1", easy: true, prompt_vi: "Trả lời câu hỏi: 'What colour is the sun?'", audio_text_en: "What colour is the sun?", options: ["Yellow", "Three", "In the kitchen", "Yes, I do"], answer: "Yellow", vi: "What colour = Hỏi màu sắc." },
      { id: "G4_2", easy: true, prompt_vi: "Trả lời câu hỏi: 'How many eyes have you got?'", audio_text_en: "How many eyes have you got?", options: ["Two", "Blue", "On the desk", "A cat"], answer: "Two", vi: "How many = Hỏi số lượng." },
      { id: "G4_3", easy: false, prompt_vi: "Trả lời câu hỏi: 'Where is the bed?'", audio_text_en: "Where is the bed?", options: ["In the bedroom", "Pink", "Five", "Yes, I do"], answer: "In the bedroom", vi: "Where = Hỏi vị trí/nơi chốn." },
      { id: "G4_4", easy: true, prompt_vi: "Trả lời câu hỏi: 'Do you like ice cream?'", audio_text_en: "Do you like ice cream?", options: ["Yes, I do.", "It is red.", "Four.", "Under the chair."], answer: "Yes, I do.", vi: "Do you like...? → Yes, I do / No, I don't." },
      { id: "G4_5", easy: false, prompt_vi: "Điền từ hỏi đúng: '___ dolls are there?' → 'Two.'", audio_text_en: "How many dolls are there?", options: ["How many", "What colour", "Where", "Who"], answer: "How many", vi: "Câu trả lời là số lượng (Two) → hỏi How many." },
      { id: "G4_6", easy: false, prompt_vi: "Điền từ hỏi đúng: '___ is the snake?' → 'In the tree.'", audio_text_en: "Where is the snake?", options: ["Where", "How many", "What colour", "Do you"], answer: "Where", vi: "Câu trả lời là vị trí (In the tree) → hỏi Where." }
    ]
  }
};
