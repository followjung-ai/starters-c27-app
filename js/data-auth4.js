/**
 * AUTHENTIC STARTERS 4 (Tests 1-3) – Full MP3 + 2D chuẩn gốc
 */
window.AUTH4_TEST_1 = {
  "id": "AUTH4_T1",
  "series": "Authentic Starters 4 (2022)",
  "seriesKey": "authentic_4",
  "name": "Authentic Starters 4 – Test 1 (Full MP3 + 2D chuẩn gốc)",
  "subtitle": "Beach Picnic • Alex's Football • Classroom Books • Lucy's Bedroom • Bookshop Speaking",
  "badge": "⭐ Chuẩn MP3 gốc",
  "listening": {
    "parts": [
      {
        "part": 1,
        "title": "Part 1: Listen and draw lines",
        "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để nối tên 5 bạn nhỏ!",
        "audioUrl": "audio/auth4_t1_L_p1.mp3",
        "sceneKey": "auth4_t1_L_p1",
        "idPrefix": "A4T1_L1",
        "fallbackSpeech": "1. Sue is looking at a lizard on the tree. 2. Eva is taking a photo. 3. Ben has a new kite. 4. Alice is playing the guitar. 5. Hugo has a jellyfish next to his feet.",
        "step1Clips": [
          {
            "id": "A4T1_L1_C1",
            "start": 107.29,
            "end": 133.77,
            "scriptEn": "The girl with the red skirt? She's looking at a **lizard on the tree**. Is she your friend **Sue**? Yes.",
            "optionsVi": [
              "Sue đang nhìn con thằn lằn trên cây",
              "Sue đang chụp ảnh",
              "Sue đang thả diều"
            ],
            "answerVi": "Sue đang nhìn con thằn lằn trên cây"
          },
          {
            "id": "A4T1_L1_C2",
            "start": 132.97,
            "end": 151.59,
            "scriptEn": "There's my friend **Eva**. **Eva's taking a photo** on her phone.",
            "optionsVi": [
              "Eva đang chụp ảnh bằng điện thoại",
              "Eva đang chơi đàn ghi-ta",
              "Eva đang đá bóng"
            ],
            "answerVi": "Eva đang chụp ảnh bằng điện thoại"
          },
          {
            "id": "A4T1_L1_C3",
            "start": 150.79,
            "end": 170.31,
            "scriptEn": "Is that boy's name **Ben**? The boy with the **kite**? Yes, that's **Ben**.",
            "optionsVi": [
              "Ben là cậu bé cầm con diều",
              "Ben là cậu bé đội mũ",
              "Ben là cậu bé ngồi dưới cây"
            ],
            "answerVi": "Ben là cậu bé cầm con diều"
          },
          {
            "id": "A4T1_L1_C4",
            "start": 169.51,
            "end": 188.85,
            "scriptEn": "There's a girl on the rug. Her name's **Alice**. Can **Alice** play that **guitar**? Yes, she can.",
            "optionsVi": [
              "Alice đang chơi đàn ghi-ta trên thảm",
              "Alice đang ăn kem",
              "Alice đang bơi"
            ],
            "answerVi": "Alice đang chơi đàn ghi-ta trên thảm"
          },
          {
            "id": "A4T1_L1_C5",
            "start": 188.05,
            "end": 208.13,
            "scriptEn": "Can you see **Hugo**? **Hugo's** my brother. There's a **jellyfish** on the sand next to his feet.",
            "optionsVi": [
              "Hugo có con sứa ở ngay cạnh chân",
              "Hugo đang đọc sách",
              "Hugo đang thả diều"
            ],
            "answerVi": "Hugo có con sứa ở ngay cạnh chân"
          }
        ],
        "questions": [
          {
            "id": "A4T1_L1_1",
            "type": "svg_match",
            "audioSegment": {
              "start": 107.29,
              "end": 133.77
            },
            "prompt": "Câu 1: Nối tên cho điểm **số 1** trên tranh",
            "script": "**Sue** is looking at a lizard.",
            "answer": "Sue"
          },
          {
            "id": "A4T1_L1_2",
            "type": "svg_match",
            "audioSegment": {
              "start": 132.97,
              "end": 151.59
            },
            "prompt": "Câu 2: Nối tên cho điểm **số 2** trên tranh",
            "script": "**Eva** is **taking a photo**.",
            "answer": "Eva"
          },
          {
            "id": "A4T1_L1_3",
            "type": "svg_match",
            "audioSegment": {
              "start": 150.79,
              "end": 170.31
            },
            "prompt": "Câu 3: Nối tên cho điểm **số 3** trên tranh",
            "script": "**Ben** is the boy with the **kite**.",
            "answer": "Ben"
          },
          {
            "id": "A4T1_L1_4",
            "type": "svg_match",
            "audioSegment": {
              "start": 169.51,
              "end": 188.85
            },
            "prompt": "Câu 4: Nối tên cho điểm **số 4** trên tranh",
            "script": "**Alice** is playing the **guitar**.",
            "answer": "Alice"
          },
          {
            "id": "A4T1_L1_5",
            "type": "svg_match",
            "audioSegment": {
              "start": 188.05,
              "end": 208.13
            },
            "prompt": "Câu 5: Nối tên cho điểm **số 5** trên tranh",
            "script": "**Hugo** has a **jellyfish** next to his feet.",
            "answer": "Hugo"
          }
        ]
      },
      {
        "part": 2,
        "title": "Part 2: Listen and write a name or a number",
        "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để điền Tên hoặc Số!",
        "audioUrl": "audio/auth4_t1_L_p2.mp3",
        "fallbackSpeech": "1. Cross (C-R-O-S-S). 2. Bath Street (B-A-T-H). 3. House 11. 4. Kim (K-I-M). 5. 19 children.",
        "step1Clips": [
          {
            "id": "A4T1_L2_C1",
            "start": 56.06,
            "end": 78,
            "scriptEn": "What's your family name, Alex? It's **Cross**. **C-R-O-S-S**.",
            "optionsVi": [
              "Họ của Alex là Cross (C-R-O-S-S)",
              "Họ của Alex là Penn (P-E-N-N)",
              "Họ của Alex là Green (G-R-E-E-N)"
            ],
            "answerVi": "Họ của Alex là Cross (C-R-O-S-S)",
            "isNameSpelling": true,
            "spellWord": "Cross"
          },
          {
            "id": "A4T1_L2_C2",
            "start": 78,
            "end": 109,
            "scriptEn": "Where do you live? I live in **Bath** Street. Is that **B-A-T-H**? Yes.",
            "optionsVi": [
              "Sống ở phố Bath (B-A-T-H)",
              "Sống ở phố Park (P-A-R-K)",
              "Sống ở phố New (N-E-W)"
            ],
            "answerVi": "Sống ở phố Bath (B-A-T-H)",
            "isNameSpelling": true,
            "spellWord": "Bath"
          },
          {
            "id": "A4T1_L2_C3",
            "start": 109,
            "end": 136,
            "scriptEn": "Which number is your house? Number **11**.",
            "optionsVi": [
              "Nhà số 11",
              "Nhà số 8",
              "Nhà số 19"
            ],
            "answerVi": "Nhà số 11"
          },
          {
            "id": "A4T1_L2_C4",
            "start": 136.66,
            "end": 165,
            "scriptEn": "My sister plays football too. What's her name? It's **Kim**. **K-I-M**.",
            "optionsVi": [
              "Chị/em gái tên là Kim (K-I-M)",
              "Chị/em gái tên là Sue (S-U-E)",
              "Chị/em gái tên là Jill (J-I-L-L)"
            ],
            "answerVi": "Chị/em gái tên là Kim (K-I-M)",
            "isNameSpelling": true,
            "spellWord": "Kim"
          },
          {
            "id": "A4T1_L2_C5",
            "start": 165,
            "end": 180,
            "scriptEn": "How many children are in the class? There are **19**.",
            "optionsVi": [
              "Có 19 bạn trong lớp",
              "Có 11 bạn trong lớp",
              "Có 8 bạn trong lớp"
            ],
            "answerVi": "Có 19 bạn trong lớp"
          }
        ],
        "questions": [
          {
            "id": "A4T1_L2_1",
            "type": "input",
            "audioSegment": {
              "start": 56.06,
              "end": 78
            },
            "prompt": "1. What's Alex's **family name**? _____",
            "script": "It's **Cross** (**C-R-O-S-S**).",
            "answer": "Cross",
            "altAnswers": [
              "cross"
            ],
            "isNameSpelling": true,
            "spellWord": "Cross"
          },
          {
            "id": "A4T1_L2_2",
            "type": "input",
            "audioSegment": {
              "start": 78,
              "end": 109
            },
            "prompt": "2. Where does Alex **live**? _____ Street",
            "script": "In **Bath** Street (**B-A-T-H**).",
            "answer": "Bath",
            "altAnswers": [
              "bath"
            ],
            "isNameSpelling": true,
            "spellWord": "Bath"
          },
          {
            "id": "A4T1_L2_3",
            "type": "input",
            "audioSegment": {
              "start": 109,
              "end": 136
            },
            "prompt": "3. Which **number** is Alex's house? _____",
            "script": "Number **11**.",
            "answer": "11",
            "altAnswers": [
              "eleven"
            ]
          },
          {
            "id": "A4T1_L2_4",
            "type": "input",
            "audioSegment": {
              "start": 136.66,
              "end": 165
            },
            "prompt": "4. What is Alex's **sister's name**? _____",
            "script": "Her name is **Kim** (**K-I-M**).",
            "answer": "Kim",
            "altAnswers": [
              "kim"
            ],
            "isNameSpelling": true,
            "spellWord": "Kim"
          },
          {
            "id": "A4T1_L2_5",
            "type": "input",
            "audioSegment": {
              "start": 165,
              "end": 180
            },
            "prompt": "5. How many **children** are in the football class? _____",
            "script": "There are **19** children.",
            "answer": "19",
            "altAnswers": [
              "nineteen"
            ]
          }
        ]
      },
      {
        "part": 3,
        "title": "Part 3: Listen and tick (✓) the box",
        "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để chọn hình A, B hoặc C!",
        "audioUrl": "audio/auth4_t1_L_p3.mp3",
        "fallbackSpeech": "1. Dan's new T-shirt is white. 2. Grandma lives on a boat. 3. Dad is in the bedroom. 4. Boy's favourite animal is bear. 5. Two dads are playing table tennis.",
        "step1Clips": [
          {
            "id": "A4T1_L3_C1",
            "start": 44.18,
            "end": 69.29,
            "scriptEn": "I like that grey T-shirt, Dan. Is it new? No, it's old. **That white one is new**.",
            "optionsVi": [
              "Áo phông mới của Dan màu trắng",
              "Áo mới màu xám",
              "Áo mới màu đen"
            ],
            "answerVi": "Áo phông mới của Dan màu trắng"
          },
          {
            "id": "A4T1_L3_C2",
            "start": 75.1,
            "end": 100,
            "scriptEn": "Does she live in an apartment? No, she doesn't. **She lives in a boat**.",
            "optionsVi": [
              "Bà sống trên một chiếc thuyền nhà",
              "Bà sống ở chung cư",
              "Bà sống trong ngôi nhà 2 tầng"
            ],
            "answerVi": "Bà sống trên một chiếc thuyền nhà"
          },
          {
            "id": "A4T1_L3_C3",
            "start": 104.26,
            "end": 134.88,
            "scriptEn": "He isn't in the living room. Is he in the garden? No. Listen. **He's in the bedroom**.",
            "optionsVi": [
              "Bố đang ở trong phòng ngủ",
              "Bố đang ở ngoài vườn",
              "Bố đang ở phòng khách"
            ],
            "answerVi": "Bố đang ở trong phòng ngủ"
          },
          {
            "id": "A4T1_L3_C4",
            "start": 134.88,
            "end": 158.78,
            "scriptEn": "Do you like the elephants? Yes, **but I really love the bears**.",
            "optionsVi": [
              "Con vật yêu thích của cậu bé là gấu",
              "Con vật yêu thích là voi",
              "Con vật yêu thích là cá sấu"
            ],
            "answerVi": "Con vật yêu thích của cậu bé là gấu"
          },
          {
            "id": "A4T1_L3_C5",
            "start": 164.66,
            "end": 197.46,
            "scriptEn": "My dad loves playing table tennis. **He's playing table tennis with your dad now**.",
            "optionsVi": [
              "Hai người bố đang chơi bóng bàn",
              "Hai bạn nhỏ đang chơi bóng bàn",
              "Hai bạn gái đang chơi bóng bàn"
            ],
            "answerVi": "Hai người bố đang chơi bóng bàn"
          }
        ],
        "questions": [
          {
            "id": "A4T1_L3_1",
            "audioSegment": {
              "start": 44.18,
              "end": 69.29
            },
            "prompt": "1. Which is **Dan's new T-shirt**?",
            "optionImages": [
              {
                "letter": "A",
                "src": "images/scenes/auth4_t1_L_p3_q1_A.png"
              },
              {
                "letter": "B",
                "src": "images/scenes/auth4_t1_L_p3_q1_B.png"
              },
              {
                "letter": "C",
                "src": "images/scenes/auth4_t1_L_p3_q1_C.png"
              }
            ],
            "options": [
              "A",
              "B",
              "C"
            ],
            "answer": "B",
            "script": "That **white** one is new."
          },
          {
            "id": "A4T1_L3_2",
            "audioSegment": {
              "start": 75.1,
              "end": 100
            },
            "prompt": "2. Where does the **girl's grandma** live?",
            "optionImages": [
              {
                "letter": "A",
                "src": "images/scenes/auth4_t1_L_p3_q2_A.png"
              },
              {
                "letter": "B",
                "src": "images/scenes/auth4_t1_L_p3_q2_B.png"
              },
              {
                "letter": "C",
                "src": "images/scenes/auth4_t1_L_p3_q2_C.png"
              }
            ],
            "options": [
              "A",
              "B",
              "C"
            ],
            "answer": "B",
            "script": "She lives in a **boat**."
          },
          {
            "id": "A4T1_L3_3",
            "audioSegment": {
              "start": 104.26,
              "end": 134.88
            },
            "prompt": "3. Where's **Dad** now?",
            "optionImages": [
              {
                "letter": "A",
                "src": "images/scenes/auth4_t1_L_p3_q3_A.png"
              },
              {
                "letter": "B",
                "src": "images/scenes/auth4_t1_L_p3_q3_B.png"
              },
              {
                "letter": "C",
                "src": "images/scenes/auth4_t1_L_p3_q3_C.png"
              }
            ],
            "options": [
              "A",
              "B",
              "C"
            ],
            "answer": "C",
            "script": "He's in the **bedroom**."
          },
          {
            "id": "A4T1_L3_4",
            "audioSegment": {
              "start": 134.88,
              "end": 158.78
            },
            "prompt": "4. What is the **boy's favourite animal**?",
            "optionImages": [
              {
                "letter": "A",
                "src": "images/scenes/auth4_t1_L_p3_q4_A.png"
              },
              {
                "letter": "B",
                "src": "images/scenes/auth4_t1_L_p3_q4_B.png"
              },
              {
                "letter": "C",
                "src": "images/scenes/auth4_t1_L_p3_q4_C.png"
              }
            ],
            "options": [
              "A",
              "B",
              "C"
            ],
            "answer": "A",
            "script": "I really love the **bears**."
          },
          {
            "id": "A4T1_L3_5",
            "audioSegment": {
              "start": 164.66,
              "end": 197.46
            },
            "prompt": "5. Who is **playing table tennis** now?",
            "optionImages": [
              {
                "letter": "A",
                "src": "images/scenes/auth4_t1_L_p3_q5_A.png"
              },
              {
                "letter": "B",
                "src": "images/scenes/auth4_t1_L_p3_q5_B.png"
              },
              {
                "letter": "C",
                "src": "images/scenes/auth4_t1_L_p3_q5_C.png"
              }
            ],
            "options": [
              "A",
              "B",
              "C"
            ],
            "answer": "C",
            "script": "**Your dad and my dad** are playing now."
          }
        ]
      },
      {
        "part": 4,
        "title": "Part 4: Listen and colour",
        "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để tô màu!",
        "audioUrl": "audio/auth4_t1_L_p4.mp3",
        "sceneKey": "auth4_t1_L_p4",
        "idPrefix": "A4T1_L4",
        "fallbackSpeech": "1. Green. 2. Purple. 3. Orange. 4. Blue. 5. Brown.",
        "step1Clips": [
          {
            "id": "A4T1_L4_C1",
            "start": 47.56,
            "end": 91.26,
            "scriptEn": "Colour the kite **on the grass** **green**.",
            "optionsVi": [
              "Tô màu xanh lá (green) con diều trên bãi cỏ",
              "Tô màu tím (purple) cho hình số 1",
              "Tô màu xanh dương (blue) cho hình số 1"
            ],
            "answerVi": "Tô màu xanh lá (green) con diều trên bãi cỏ"
          },
          {
            "id": "A4T1_L4_C2",
            "start": 90.46,
            "end": 125,
            "scriptEn": "Colour the kite **in the boy's hand** **purple**.",
            "optionsVi": [
              "Tô màu tím (purple) con diều trên tay cậu bé",
              "Tô màu cam (orange) cho hình số 2",
              "Tô màu vàng (yellow) cho hình số 2"
            ],
            "answerVi": "Tô màu tím (purple) con diều trên tay cậu bé"
          },
          {
            "id": "A4T1_L4_C3",
            "start": 125,
            "end": 159.43,
            "scriptEn": "Colour the kite **next to the bike** **orange**.",
            "optionsVi": [
              "Tô màu cam (orange) con diều cạnh chiếc xe đạp",
              "Tô màu nâu (brown) cho hình số 3",
              "Tô màu xanh lá (green) cho hình số 3"
            ],
            "answerVi": "Tô màu cam (orange) con diều cạnh chiếc xe đạp"
          },
          {
            "id": "A4T1_L4_C4",
            "start": 158.63,
            "end": 192.82,
            "scriptEn": "Colour the kite **on the table** **blue**.",
            "optionsVi": [
              "Tô màu xanh dương (blue) con diều trên mặt bàn",
              "Tô màu tím (purple) cho hình số 4",
              "Tô màu đỏ (red) cho hình số 4"
            ],
            "answerVi": "Tô màu xanh dương (blue) con diều trên mặt bàn"
          },
          {
            "id": "A4T1_L4_C5",
            "start": 192.02,
            "end": 214,
            "scriptEn": "Colour the kite **next to the chair** **brown**.",
            "optionsVi": [
              "Tô màu nâu (brown) con diều cạnh chiếc ghế gỗ",
              "Tô màu cam (orange) cho hình số 5",
              "Tô màu xanh lá (green) cho hình số 5"
            ],
            "answerVi": "Tô màu nâu (brown) con diều cạnh chiếc ghế gỗ"
          }
        ],
        "questions": [
          {
            "id": "A4T1_L4_1",
            "type": "svg_colour",
            "audioSegment": {
              "start": 47.56,
              "end": 91.26
            },
            "prompt": "Câu 1: Tô màu con diều **số 1** trên tranh",
            "script": "Colour the kite **on the grass** **green**.",
            "answer": "green",
            "hintVi": "Con diều trên bãi cỏ tô màu xanh lá (green)."
          },
          {
            "id": "A4T1_L4_2",
            "type": "svg_colour",
            "audioSegment": {
              "start": 90.46,
              "end": 125
            },
            "prompt": "Câu 2: Tô màu con diều **số 2** trên tranh",
            "script": "Colour the kite **in the boy's hand** **purple**.",
            "answer": "purple",
            "hintVi": "Con diều trên tay cậu bé tô màu tím (purple)."
          },
          {
            "id": "A4T1_L4_3",
            "type": "svg_colour",
            "audioSegment": {
              "start": 125,
              "end": 159.43
            },
            "prompt": "Câu 3: Tô màu con diều **số 3** trên tranh",
            "script": "Colour the kite **next to the bike** **orange**.",
            "answer": "orange",
            "hintVi": "Con diều cạnh xe đạp tô màu cam (orange)."
          },
          {
            "id": "A4T1_L4_4",
            "type": "svg_colour",
            "audioSegment": {
              "start": 158.63,
              "end": 192.82
            },
            "prompt": "Câu 4: Tô màu con diều **số 4** trên tranh",
            "script": "Colour the kite **on the table** **blue**.",
            "answer": "blue",
            "hintVi": "Con diều trên bàn tô màu xanh dương (blue)."
          },
          {
            "id": "A4T1_L4_5",
            "type": "svg_colour",
            "audioSegment": {
              "start": 192.02,
              "end": 214
            },
            "prompt": "Câu 5: Tô màu con diều **số 5** trên tranh",
            "script": "Colour the kite **next to the chair** **brown**.",
            "answer": "brown",
            "hintVi": "Con diều cạnh chiếc ghế tô màu nâu (brown)."
          }
        ]
      }
    ]
  },
  "readingWriting": {
    "parts": [
      {
        "part": 1,
        "title": "Part 1: Look and read. Put a tick (✓) or a cross (✗)",
        "instruction": "Nhìn tranh và đọc câu. Chọn Đúng (✓) hoặc Sai (✗).",
        "questions": [
          {
            "id": "A4T1_RW1_1",
            "type": "tickcross",
            "image": "images/scenes/auth4_t1_RW_p1_1.png",
            "prompt": "1. This is a board.",
            "answer": "tick"
          },
          {
            "id": "A4T1_RW1_2",
            "type": "tickcross",
            "image": "images/scenes/auth4_t1_RW_p1_2.png",
            "prompt": "2. These are shorts.",
            "answer": "cross"
          },
          {
            "id": "A4T1_RW1_3",
            "type": "tickcross",
            "image": "images/scenes/auth4_t1_RW_p1_3.png",
            "prompt": "3. This is an ear.",
            "answer": "cross"
          },
          {
            "id": "A4T1_RW1_4",
            "type": "tickcross",
            "image": "images/scenes/auth4_t1_RW_p1_4.png",
            "prompt": "4. These are limes.",
            "answer": "tick"
          },
          {
            "id": "A4T1_RW1_5",
            "type": "tickcross",
            "image": "images/scenes/auth4_t1_RW_p1_5.png",
            "prompt": "5. This is a tennis racket.",
            "answer": "tick"
          }
        ]
      },
      {
        "part": 2,
        "title": "Part 2: Look and read. Write YES or NO",
        "instruction": "Bước 1: Đọc hiểu nghĩa tiếng Việt từng câu (ẩn tranh). Đạt ≥80% sẽ mở khóa Bước 2 để nhìn tranh chọn YES / NO!",
        "sceneImage": "images/scenes/auth4_t1_RW_p2.png",
        "step1Title": "Bước 1 / 2: Hiểu nghĩa câu nhận định (chưa mở tranh)",
        "step2ButtonText": "Tiếp tục -> Mở khóa Bước 2: Nhìn tranh chọn YES/NO",
        "step1Prep": [
          {
            "id": "A4T1_RW2_P1",
            "promptEn": "The crocodile has got a cake on its tail.",
            "audioEn": "The crocodile has got a cake on its tail.",
            "optionsVi": [
              "Con cá sấu có một chiếc bánh ở trên đuôi.",
              "Con cá sấu đang ăn một quả chuối.",
              "Con cá sấu đang ngủ dưới nước."
            ],
            "answerVi": "Con cá sấu có một chiếc bánh ở trên đuôi."
          },
          {
            "id": "A4T1_RW2_P2",
            "promptEn": "The elephant is holding four balloons.",
            "audioEn": "The elephant is holding four balloons.",
            "optionsVi": [
              "Con voi đang cầm bốn quả bóng bay.",
              "Con voi đang cầm hai quả táo.",
              "Con voi đang đội một chiếc mũ."
            ],
            "answerVi": "Con voi đang cầm bốn quả bóng bay."
          },
          {
            "id": "A4T1_RW2_P3",
            "promptEn": "There is a spider on the tree.",
            "audioEn": "There is a spider on the tree.",
            "optionsVi": [
              "Có một con nhện ở trên cái cây.",
              "Có một con mèo ở trên cây.",
              "Có một con cá ở dưới sông."
            ],
            "answerVi": "Có một con nhện ở trên cái cây."
          },
          {
            "id": "A4T1_RW2_P4",
            "promptEn": "The bird has got a flower in its mouth.",
            "audioEn": "The bird has got a flower in its mouth.",
            "optionsVi": [
              "Con chim đang ngậm một bông hoa trong miệng.",
              "Con chim đang đậu trên lưng voi.",
              "Con chim đang uống nước."
            ],
            "answerVi": "Con chim đang ngậm một bông hoa trong miệng."
          },
          {
            "id": "A4T1_RW2_P5",
            "promptEn": "The watermelon is between the bananas and the pineapple.",
            "audioEn": "The watermelon is between the bananas and the pineapple.",
            "optionsVi": [
              "Quả dưa hấu ở giữa những quả chuối và quả dứa.",
              "Quả dưa hấu ở trên đầu con khỉ.",
              "Quả dưa hấu ở dưới nước."
            ],
            "answerVi": "Quả dưa hấu ở giữa những quả chuối và quả dứa."
          }
        ],
        "questions": [
          {
            "id": "A4T1_RW2_1",
            "type": "yesno",
            "prompt": "1. The crocodile has got a cake on its tail.",
            "answer": "yes"
          },
          {
            "id": "A4T1_RW2_2",
            "type": "yesno",
            "prompt": "2. The elephant is holding four balloons.",
            "answer": "yes"
          },
          {
            "id": "A4T1_RW2_3",
            "type": "yesno",
            "prompt": "3. There is a spider on the tree.",
            "answer": "yes"
          },
          {
            "id": "A4T1_RW2_4",
            "type": "yesno",
            "prompt": "4. The bird has got a flower in its mouth.",
            "answer": "no"
          },
          {
            "id": "A4T1_RW2_5",
            "type": "yesno",
            "prompt": "5. The watermelon is between the bananas and the pineapple.",
            "answer": "no"
          }
        ]
      },
      {
        "part": 3,
        "title": "Part 3: Look at the pictures. Look at the letters. Write the words",
        "instruction": "Nhìn hình và các chữ cái gợi ý, viết lại từ tiếng Anh đúng chính tả.",
        "questions": [
          {
            "id": "A4T1_RW3_1",
            "type": "input",
            "image": "images/scenes/auth4_t1_RW_p3_1.png",
            "prompt": "1. (i, b, k, e)",
            "answer": "bike"
          },
          {
            "id": "A4T1_RW3_2",
            "type": "input",
            "image": "images/scenes/auth4_t1_RW_p3_2.png",
            "prompt": "2. (o, b, a, t)",
            "answer": "boat"
          },
          {
            "id": "A4T1_RW3_3",
            "type": "input",
            "image": "images/scenes/auth4_t1_RW_p3_3.png",
            "prompt": "3. (e, a, n, p, l)",
            "answer": "plane"
          },
          {
            "id": "A4T1_RW3_4",
            "type": "input",
            "image": "images/scenes/auth4_t1_RW_p3_4.png",
            "prompt": "4. (r, t, a, n, i)",
            "answer": "train"
          },
          {
            "id": "A4T1_RW3_5",
            "type": "input",
            "image": "images/scenes/auth4_t1_RW_p3_5.png",
            "prompt": "5. (o, t, l, i, p, e, h, r, c, e)",
            "answer": "helicopter"
          }
        ]
      },
      {
        "part": 4,
        "title": "Part 4: Read this. Choose a word from the box",
        "instruction": "Bước 1: Hiểu từ trong kho và nghĩa các câu trong bài. Đạt ≥80% sẽ mở khóa Bước 2 để gõ từ vào đoạn văn!",
        "step1Title": "Bước 1 / 2: Hiểu từ trong kho (1A) & câu ngữ cảnh (1B)",
        "step2ButtonText": "Tiếp tục -> Mở khóa Bước 2: Đọc đoạn văn và gõ từ",
        "step1Prep": [
          {
            "id": "A4T1_RW4_A1",
            "section": "1A",
            "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
            "promptEn": "cupboard",
            "audioEn": "cupboard",
            "optionsVi": [
              "tủ quần áo / tủ đựng đồ",
              "cái bàn",
              "cái ghế"
            ],
            "answerVi": "tủ quần áo / tủ đựng đồ"
          },
          {
            "id": "A4T1_RW4_A2",
            "section": "1A",
            "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
            "promptEn": "posters",
            "audioEn": "posters",
            "optionsVi": [
              "những tấm áp phích",
              "những quyển sách",
              "những củ hành"
            ],
            "answerVi": "những tấm áp phích"
          },
          {
            "id": "A4T1_RW4_A3",
            "section": "1A",
            "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
            "promptEn": "games",
            "audioEn": "games",
            "optionsVi": [
              "trò chơi",
              "bức tranh",
              "âm nhạc"
            ],
            "answerVi": "trò chơi"
          },
          {
            "id": "A4T1_RW4_A4",
            "section": "1A",
            "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
            "promptEn": "radio",
            "audioEn": "radio",
            "optionsVi": [
              "cái đài phát thanh",
              "cái tivi",
              "cái đèn"
            ],
            "answerVi": "cái đài phát thanh"
          },
          {
            "id": "A4T1_RW4_A5",
            "section": "1A",
            "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
            "promptEn": "book",
            "audioEn": "book",
            "optionsVi": [
              "quyển sách",
              "quả bóng",
              "cái mũ"
            ],
            "answerVi": "quyển sách"
          },
          {
            "id": "A4T1_RW4_B1",
            "section": "1B",
            "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
            "promptEn": "She's got a (1) ___ for her clothes.",
            "audioEn": "She's got a for her clothes.",
            "optionsVi": [
              "Cô ấy có một cái tủ đựng quần áo.",
              "Cô ấy có một cái bàn để ăn cơm.",
              "Cô ấy có một cái đài trên giường."
            ],
            "answerVi": "Cô ấy có một cái tủ đựng quần áo."
          },
          {
            "id": "A4T1_RW4_B2",
            "section": "1B",
            "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
            "promptEn": "Lucy has got cool (2) ___ on the walls.",
            "audioEn": "Lucy has got cool on the walls.",
            "optionsVi": [
              "Lucy có những tấm áp phích rất đẹp trên tường.",
              "Lucy có những củ hành trên tường.",
              "Lucy có chiếc xe đạp trên tường."
            ],
            "answerVi": "Lucy có những tấm áp phích rất đẹp trên tường."
          },
          {
            "id": "A4T1_RW4_B3",
            "section": "1B",
            "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
            "promptEn": "Lucy sits on her bed and plays (3) ___ on her tablet.",
            "audioEn": "Lucy sits on her bed and plays on her tablet.",
            "optionsVi": [
              "Lucy ngồi trên giường và chơi trò chơi trên máy tính bảng.",
              "Lucy ngồi trên giường và ăn tối.",
              "Lucy ngồi trên giường và đá bóng."
            ],
            "answerVi": "Lucy ngồi trên giường và chơi trò chơi trên máy tính bảng."
          },
          {
            "id": "A4T1_RW4_B4",
            "section": "1B",
            "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
            "promptEn": "Lucy likes to listen to music on the (4) ___.",
            "audioEn": "Lucy likes to listen to music on the.",
            "optionsVi": [
              "Lucy thích nghe nhạc trên đài phát thanh.",
              "Lucy thích nghe nhạc trên tủ quần áo.",
              "Lucy thích ngủ trên bàn."
            ],
            "answerVi": "Lucy thích nghe nhạc trên đài phát thanh."
          },
          {
            "id": "A4T1_RW4_B5",
            "section": "1B",
            "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
            "promptEn": "In the evening, she reads a (5) ___ in bed.",
            "audioEn": "In the evening, she reads a in bed.",
            "optionsVi": [
              "Vào buổi tối, cô ấy đọc một quyển sách trên giường.",
              "Vào buổi tối, cô ấy ăn một củ hành.",
              "Vào buổi tối, cô ấy bơi ở bể bơi."
            ],
            "answerVi": "Vào buổi tối, cô ấy đọc một quyển sách trên giường."
          }
        ],
        "wordBank": [
          {
            "word": "table",
            "image": "images/vocab/wb_auth4_t1_table.png",
            "isExample": true
          },
          {
            "word": "onions",
            "image": "images/vocab/wb_auth4_t1_onions.png"
          },
          {
            "word": "book",
            "image": "images/vocab/wb_auth4_t1_book.png"
          },
          {
            "word": "games",
            "image": "images/vocab/wb_auth4_t1_games.png"
          },
          {
            "word": "radio",
            "image": "images/vocab/wb_auth4_t1_radio.png"
          },
          {
            "word": "cupboard",
            "image": "images/vocab/wb_auth4_t1_cupboard.png"
          },
          {
            "word": "baby",
            "image": "images/vocab/wb_auth4_t1_baby.png"
          },
          {
            "word": "posters",
            "image": "images/vocab/wb_auth4_t1_posters.png"
          }
        ],
        "passage": "This is Lucy's bedroom. There is a **(Ví dụ: table)** with a lamp on it and she's got a **(1) ___** for her clothes. Lucy has got cool **(2) ___** on the walls. Lucy sits on her bed and plays **(3) ___** on her tablet. Lucy likes to listen to music on the **(4) ___** and draw pictures in her room. In the evening, she reads a **(5) ___** in bed.",
        "questions": [
          {
            "id": "A4T1_RW4_1",
            "type": "input",
            "isWordBankInput": true,
            "prompt": "Chỗ trống (1)",
            "answer": "cupboard"
          },
          {
            "id": "A4T1_RW4_2",
            "type": "input",
            "isWordBankInput": true,
            "prompt": "Chỗ trống (2)",
            "answer": "posters"
          },
          {
            "id": "A4T1_RW4_3",
            "type": "input",
            "isWordBankInput": true,
            "prompt": "Chỗ trống (3)",
            "answer": "games"
          },
          {
            "id": "A4T1_RW4_4",
            "type": "input",
            "isWordBankInput": true,
            "prompt": "Chỗ trống (4)",
            "answer": "radio"
          },
          {
            "id": "A4T1_RW4_5",
            "type": "input",
            "isWordBankInput": true,
            "prompt": "Chỗ trống (5)",
            "answer": "book"
          }
        ]
      },
      {
        "part": 5,
        "title": "Part 5: Look at the pictures and read the questions. Write one-word answers",
        "instruction": "Bước 1: Hiểu nghĩa các câu hỏi. Đạt ≥80% sẽ mở khóa Bước 2 để xem 3 tranh câu chuyện và trả lời 1 từ!",
        "storyImages": [
          "images/scenes/auth4_t1_RW_p5_1.png",
          "images/scenes/auth4_t1_RW_p5_2.png",
          "images/scenes/auth4_t1_RW_p5_3.png"
        ],
        "step1Title": "Bước 1 / 2: Hiểu nghĩa câu hỏi trước khi xem tranh",
        "step1Prep": [
          {
            "id": "A4T1_RW5_P1",
            "promptEn": "Who is pointing at the ball?",
            "audioEn": "Who is pointing at the ball?",
            "optionsVi": [
              "Ai đang chỉ vào quả bóng?",
              "Ai đang đá quả bóng?",
              "Quả bóng màu gì?"
            ],
            "answerVi": "Ai đang chỉ vào quả bóng?"
          },
          {
            "id": "A4T1_RW5_P2",
            "promptEn": "Where is the ball now?",
            "audioEn": "Where is the ball now?",
            "optionsVi": [
              "Bây giờ quả bóng đang ở đâu?",
              "Ai đang cầm quả bóng?",
              "Có mấy quả bóng?"
            ],
            "answerVi": "Bây giờ quả bóng đang ở đâu?"
          },
          {
            "id": "A4T1_RW5_P3",
            "promptEn": "What has the girl got in her hand?",
            "audioEn": "What has the girl got in her hand?",
            "optionsVi": [
              "Cô gái đang cầm cái gì trên tay?",
              "Cô gái đang mặc gì?",
              "Cô gái đang ở đâu?"
            ],
            "answerVi": "Cô gái đang cầm cái gì trên tay?"
          },
          {
            "id": "A4T1_RW5_P4",
            "promptEn": "Who is looking at the computer?",
            "audioEn": "Who is looking at the computer?",
            "optionsVi": [
              "Ai đang nhìn vào máy tính?",
              "Ai đang ngủ?",
              "Máy tính ở đâu?"
            ],
            "answerVi": "Ai đang nhìn vào máy tính?"
          },
          {
            "id": "A4T1_RW5_P5",
            "promptEn": "Where is the cat now?",
            "audioEn": "Where is the cat now?",
            "optionsVi": [
              "Bây giờ con mèo đang ở đâu?",
              "Con mèo màu gì?",
              "Con mèo đang ăn gì?"
            ],
            "answerVi": "Bây giờ con mèo đang ở đâu?"
          }
        ],
        "questions": [
          {
            "id": "A4T1_RW5_1",
            "type": "input",
            "prompt": "1. Who is pointing at the ball? (Picture 1) → the _____",
            "answer": "girl",
            "altAnswers": []
          },
          {
            "id": "A4T1_RW5_2",
            "type": "input",
            "prompt": "2. Where is the ball now? (Picture 2) → on the _____",
            "answer": "armchair",
            "altAnswers": [
              "chair"
            ]
          },
          {
            "id": "A4T1_RW5_3",
            "type": "input",
            "prompt": "3. What has the girl got in her hand? (Picture 2) → a _____",
            "answer": "book",
            "altAnswers": [
              "cup"
            ]
          },
          {
            "id": "A4T1_RW5_4",
            "type": "input",
            "prompt": "4. Who is looking at the computer? (Picture 3) → the _____",
            "answer": "man",
            "altAnswers": [
              "dad"
            ]
          },
          {
            "id": "A4T1_RW5_5",
            "type": "input",
            "prompt": "5. Where is the cat now? (Picture 3) → in the _____",
            "answer": "box",
            "altAnswers": [
              "basket"
            ]
          }
        ]
      }
    ]
  },
  "speaking": {
    "interactive": {
      "sceneImage": "images/scenes/auth4_t1_S_scene.png",
      "hotspots": {
        "bookcase": {
          "x": 75,
          "y": 32,
          "r": 14,
          "label": "the bookcase"
        },
        "clock": {
          "x": 44,
          "y": 15,
          "r": 8,
          "label": "the clock"
        },
        "armchairs": {
          "x": 34,
          "y": 57,
          "r": 13,
          "label": "the armchairs"
        },
        "car": {
          "x": 41,
          "y": 88,
          "r": 9,
          "label": "the red car"
        },
        "cat": {
          "x": 36,
          "y": 75,
          "r": 9,
          "label": "the cat"
        },
        "baby": {
          "x": 78,
          "y": 72,
          "r": 11,
          "label": "the baby"
        },
        "rug": {
          "x": 54,
          "y": 83,
          "r": 13,
          "label": "the rug"
        },
        "table": {
          "x": 63,
          "y": 72,
          "r": 11,
          "label": "the table"
        }
      },
      "pointHotspotKeys": [
        "clock",
        "armchairs"
      ],
      "dropZones": {
        "on_rug": {
          "x": 54,
          "y": 83,
          "r": 14,
          "label": "trên tấm thảm"
        },
        "under_table": {
          "x": 63,
          "y": 78,
          "r": 13,
          "label": "dưới gầm bàn"
        }
      },
      "part1Cards": [
        {
          "id": "cap",
          "label": "cap",
          "image": "images/scenes/obj_auth4_t1_cap.png"
        },
        {
          "id": "ball",
          "label": "ball",
          "image": "images/scenes/obj_auth4_t1_ball.png"
        },
        {
          "id": "ruler",
          "label": "ruler",
          "image": "images/scenes/obj_auth4_t1_ruler.png"
        },
        {
          "id": "table_tennis",
          "label": "table tennis",
          "image": "images/scenes/obj_auth4_t1_table_tennis.png"
        },
        {
          "id": "bike",
          "label": "bike",
          "image": "images/scenes/obj_auth4_t1_bike.png"
        },
        {
          "id": "banana",
          "label": "banana",
          "image": "images/scenes/obj_auth4_t1_banana.png"
        },
        {
          "id": "tv",
          "label": "tv",
          "image": "images/scenes/obj_auth4_t1_tv.png"
        },
        {
          "id": "clock",
          "label": "clock",
          "image": "images/scenes/obj_auth4_t1_clock.png"
        }
      ],
      "steps": [
        {
          "id": "SP_INTRO",
          "partLabel": "Mở đầu (Greeting)",
          "mode": "speak",
          "examinerEn": "Hello. My name's Jane. What's your name?",
          "questionVi": "Xin chào. Tên của cô là Jane. Tên của con là gì?",
          "backupEn": "Is your name An?",
          "evalType": "open",
          "topic": "name",
          "sampleAnswer": "My name's An."
        },
        {
          "id": "SP_P1_INTRO",
          "partLabel": "Part 1: Làm quen tranh",
          "mode": "scene_intro",
          "highlightKey": "bookcase",
          "examinerEn": "Look at this. This is a bookshop. These people are choosing new books. Here's the bookcase.",
          "hintVi": "Nhìn tranh hiệu sách: Đây là giá sách."
        },
        {
          "id": "SP_P1_CLOCK",
          "partLabel": "Part 1: Chạm đồ vật 1/2",
          "mode": "point_scene",
          "targetKey": "clock",
          "examinerEn": "Where's the clock?",
          "questionVi": "Đồng hồ treo tường ở đâu?",
          "backupEn": "Is this the clock?",
          "hintVi": "Con hãy bấm chạm vào chiếc đồng hồ trên tường nhé!"
        },
        {
          "id": "SP_P1_ARMCHAIRS",
          "partLabel": "Part 1: Chạm đồ vật 2/2",
          "mode": "point_scene",
          "targetKey": "armchairs",
          "examinerEn": "Where are the armchairs?",
          "questionVi": "Những chiếc ghế bành ở đâu?",
          "backupEn": "Are these the armchairs?",
          "hintVi": "Con hãy bấm chạm vào những chiếc ghế bành trên tranh nhé!"
        },
        {
          "id": "SP_P1_CAP",
          "partLabel": "Part 1: Thẻ đồ vật 1/2 – Cap",
          "mode": "pick_and_place",
          "cardId": "cap",
          "dropZoneKey": "on_rug",
          "pickExaminerEn": "Now look at these. Which is the cap?",
          "pickHintVi": "Tìm và chạm đúng thẻ chiếc mũ lưỡi trai (cap) trong 8 thẻ.",
          "placeExaminerEn": "Now you put the cap on the rug.",
          "placeBackupEn": "Where's the rug? On the rug.",
          "placeHintVi": "Kéo thả thẻ chiếc mũ đặt lên tấm thảm."
        },
        {
          "id": "SP_P1_RULER",
          "partLabel": "Part 1: Thẻ đồ vật 2/2 – Ruler",
          "mode": "pick_and_place",
          "cardId": "ruler",
          "dropZoneKey": "under_table",
          "pickExaminerEn": "Which is the ruler?",
          "pickHintVi": "Tìm và chạm đúng thẻ cái thước kẻ (ruler) trong 8 thẻ.",
          "placeExaminerEn": "Put the ruler under the table.",
          "placeBackupEn": "Where's the table? Under the table.",
          "placeHintVi": "Kéo thả thẻ cái thước kẻ đặt dưới gầm bàn."
        },
        {
          "id": "SP_P2_CAR_1",
          "partLabel": "Part 2: Chi tiết tranh (Car – Câu 1/3)",
          "mode": "scene_speak",
          "highlightKey": "car",
          "examinerEn": "Now, what's this?",
          "questionVi": "Đây là cái gì?",
          "backupEn": "Is it a car?",
          "evalType": "fixed",
          "keywords": [
            "car"
          ],
          "sampleAnswer": "It's a car."
        },
        {
          "id": "SP_P2_CAR_2",
          "partLabel": "Part 2: Chi tiết tranh (Car – Câu 2/3)",
          "mode": "scene_speak",
          "highlightKey": "car",
          "examinerEn": "What colour is it?",
          "questionVi": "Nó màu gì?",
          "backupEn": "Is it blue or red?",
          "evalType": "fixed",
          "keywords": [
            "red"
          ],
          "sampleAnswer": "It's red."
        },
        {
          "id": "SP_P2_CAR_3",
          "partLabel": "Part 2: Chi tiết tranh (Car – Câu 3/3)",
          "mode": "scene_speak",
          "highlightKey": "car",
          "examinerEn": "How many cars are there?",
          "questionVi": "Có bao nhiêu chiếc ô tô?",
          "backupEn": "Are there five? Four?",
          "evalType": "fixed",
          "keywords": [
            "four",
            "4"
          ],
          "sampleAnswer": "There are four cars."
        },
        {
          "id": "SP_P2_CAT",
          "partLabel": "Part 2: Chi tiết tranh (Cat)",
          "mode": "scene_speak",
          "highlightKey": "cat",
          "examinerEn": "What's the cat doing?",
          "questionVi": "Con mèo đang làm gì?",
          "backupEn": "Is it sleeping?",
          "evalType": "fixed",
          "keywords": [
            "sleep",
            "sleeping",
            "lying"
          ],
          "sampleAnswer": "It's sleeping."
        },
        {
          "id": "SP_P2_BABY",
          "partLabel": "Part 2: Chi tiết tranh (Baby)",
          "mode": "scene_speak",
          "highlightKey": "baby",
          "examinerEn": "Tell me about the baby.",
          "questionVi": "Hãy kể cho cô về em bé.",
          "backupEn": "What's she doing? What's she wearing?",
          "evalType": "fixed",
          "keywords": [
            "pointing",
            "purple",
            "t-shirt",
            "shirt",
            "sitting",
            "smiling",
            "baby"
          ],
          "sampleAnswer": "She's pointing. She's wearing a purple T-shirt."
        },
        {
          "id": "SP_P3_TT_1",
          "partLabel": "Part 3.1: Object Card – Table Tennis (1/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t1_table_tennis.png",
          "examinerEn": "What's this?",
          "questionVi": "Đây là môn gì?",
          "backupEn": "Is it table tennis?",
          "evalType": "fixed",
          "keywords": [
            "table tennis",
            "tennis",
            "ping pong",
            "bat"
          ],
          "sampleAnswer": "It's table tennis."
        },
        {
          "id": "SP_P3_TT_2",
          "partLabel": "Part 3.1: Object Card – Table Tennis (2/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t1_table_tennis.png",
          "examinerEn": "Do you like table tennis?",
          "questionVi": "Con có thích bóng bàn không?",
          "backupEn": "Yes or no?",
          "evalType": "open",
          "topic": "yesno",
          "sampleAnswer": "Yes, I do."
        },
        {
          "id": "SP_P3_TT_3",
          "partLabel": "Part 3.1: Object Card – Table Tennis (3/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t1_table_tennis.png",
          "examinerEn": "What sport do you play?",
          "questionVi": "Con chơi môn thể thao nào?",
          "backupEn": "Do you play football?",
          "evalType": "open",
          "topic": "sport",
          "sampleAnswer": "I play football."
        },
        {
          "id": "SP_P3_BIKE_1",
          "partLabel": "Part 3.2: Object Card – Bike (1/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t1_bike.png",
          "examinerEn": "What's this?",
          "questionVi": "Đây là cái gì?",
          "backupEn": "Is it a bike?",
          "evalType": "fixed",
          "keywords": [
            "bike",
            "bicycle"
          ],
          "sampleAnswer": "It's a bike."
        },
        {
          "id": "SP_P3_BIKE_2",
          "partLabel": "Part 3.2: Object Card – Bike (2/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t1_bike.png",
          "examinerEn": "Can you ride a bike?",
          "questionVi": "Con có biết đi xe đạp không?",
          "backupEn": "Yes or no?",
          "evalType": "open",
          "topic": "yesno",
          "sampleAnswer": "Yes, I can."
        },
        {
          "id": "SP_P3_BIKE_3",
          "partLabel": "Part 3.2: Object Card – Bike (3/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t1_bike.png",
          "examinerEn": "What colour is this bike?",
          "questionVi": "Chiếc xe đạp này màu gì?",
          "backupEn": "Is it green?",
          "evalType": "fixed",
          "keywords": [
            "green",
            "blue",
            "red",
            "yellow"
          ],
          "sampleAnswer": "It's green."
        },
        {
          "id": "SP_P3_BANANA_1",
          "partLabel": "Part 3.3: Object Card – Banana (1/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t1_banana.png",
          "examinerEn": "What's this?",
          "questionVi": "Đây là quả gì?",
          "backupEn": "Is it a banana?",
          "evalType": "fixed",
          "keywords": [
            "banana"
          ],
          "sampleAnswer": "It's a banana."
        },
        {
          "id": "SP_P3_BANANA_2",
          "partLabel": "Part 3.3: Object Card – Banana (2/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t1_banana.png",
          "examinerEn": "Do you eat bananas?",
          "questionVi": "Con có ăn chuối không?",
          "backupEn": "Yes or no?",
          "evalType": "open",
          "topic": "yesno",
          "sampleAnswer": "Yes, I do."
        },
        {
          "id": "SP_P3_BANANA_3",
          "partLabel": "Part 3.3: Object Card – Banana (3/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t1_banana.png",
          "examinerEn": "What's your favourite fruit?",
          "questionVi": "Trái cây yêu thích của con là gì?",
          "backupEn": "Do you like pineapples?",
          "evalType": "open",
          "topic": "fruit",
          "sampleAnswer": "My favourite fruit is pineapple."
        },
        {
          "id": "SP_P3_TV_1",
          "partLabel": "Part 3.4: Object Card – TV (1/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t1_tv.png",
          "examinerEn": "What's this?",
          "questionVi": "Đây là cái gì?",
          "backupEn": "Is it a television?",
          "evalType": "fixed",
          "keywords": [
            "tv",
            "television"
          ],
          "sampleAnswer": "It's a television."
        },
        {
          "id": "SP_P3_TV_2",
          "partLabel": "Part 3.4: Object Card – TV (2/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t1_tv.png",
          "examinerEn": "Is there a television in your home?",
          "questionVi": "Nhà con có tivi không?",
          "backupEn": "Yes or no?",
          "evalType": "open",
          "topic": "yesno",
          "sampleAnswer": "Yes, there is."
        },
        {
          "id": "SP_P3_TV_3",
          "partLabel": "Part 3.4: Object Card – TV (3/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t1_tv.png",
          "examinerEn": "Which room do you watch television in?",
          "questionVi": "Con xem tivi ở phòng nào?",
          "backupEn": "Do you watch television in the living room?",
          "evalType": "open",
          "topic": "room",
          "sampleAnswer": "In the living room."
        },
        {
          "id": "SP_P4_1",
          "partLabel": "Part 4: Câu hỏi cá nhân (1/3)",
          "mode": "speak",
          "examinerEn": "Now, what's the name of your school?",
          "questionVi": "Tên trường học của con là gì?",
          "backupEn": "Is your school big?",
          "evalType": "open",
          "topic": "school",
          "sampleAnswer": "My school is Starters Primary School."
        },
        {
          "id": "SP_P4_2",
          "partLabel": "Part 4: Câu hỏi cá nhân (2/3)",
          "mode": "speak",
          "examinerEn": "Is your classroom big or small?",
          "questionVi": "Lớp học của con to hay nhỏ?",
          "backupEn": "Is your classroom big?",
          "evalType": "open",
          "topic": "size",
          "sampleAnswer": "It's big."
        },
        {
          "id": "SP_P4_3",
          "partLabel": "Part 4: Câu hỏi cá nhân (3/3)",
          "mode": "speak",
          "examinerEn": "Where do you go after school?",
          "questionVi": "Sau giờ học con đi đâu?",
          "backupEn": "Do you go to the park after school?",
          "evalType": "open",
          "topic": "place",
          "sampleAnswer": "I go to the park."
        },
        {
          "id": "SP_END",
          "partLabel": "Hoàn thành bài thi Nói",
          "mode": "finish",
          "examinerEn": "OK. Thank you. Goodbye!",
          "hintVi": "Tuyệt vời! Con đã hoàn thành trọn vẹn bài thi Speaking Test 1!"
        }
      ]
    },
    "parts": [
      {
        "part": 1,
        "title": "Part 1: Bookshop Scene & Object Cards",
        "questions": [
          {
            "id": "A4T1_S1",
            "prompt": "Where's the clock/armchairs? Put the cap on the rug & ruler under the table.",
            "sampleAnswer": "Here it is."
          }
        ]
      },
      {
        "part": 2,
        "title": "Part 2: Questions about Bookshop Scene",
        "questions": [
          {
            "id": "A4T1_S2",
            "prompt": "What's this? (red car) / What's the cat doing? / Tell me about the baby.",
            "sampleAnswer": "It's a red car. There are four cars. The cat is sleeping."
          }
        ]
      },
      {
        "part": 3,
        "title": "Part 3: Object Cards",
        "questions": [
          {
            "id": "A4T1_S3",
            "prompt": "Table tennis / Bike / Banana / TV",
            "sampleAnswer": "It's table tennis. I play football."
          }
        ]
      },
      {
        "part": 4,
        "title": "Part 4: Personal Questions",
        "questions": [
          {
            "id": "A4T1_S4",
            "prompt": "School name? / Classroom big or small? / After school?",
            "sampleAnswer": "It's big. I go to the park."
          }
        ]
      }
    ]
  }
};

window.AUTH4_TEST_2 = {
  "id": "AUTH4_T2",
  "series": "Authentic Starters 4 (2022)",
  "seriesKey": "authentic_4",
  "name": "Authentic Starters 4 – Test 2 (Full MP3 + 2D chuẩn gốc)",
  "subtitle": "Living Room • Monster Candy • Kitchen Apples • Cousin Nick • Park Speaking",
  "badge": "⭐ Chuẩn MP3 gốc",
  "listening": {
    "parts": [
      {
        "part": 1,
        "title": "Part 1: Listen and draw lines",
        "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để nối tên 5 bạn nhỏ!",
        "audioUrl": "audio/auth4_t2_L_p1.mp3",
        "sceneKey": "auth4_t2_L_p1",
        "idPrefix": "A4T2_L1",
        "fallbackSpeech": "1. Tom is sitting next to flowers eating a burger. 2. Alice has birds on her jacket. 3. Grace is pointing to the dog. 4. Mark has a plane. 5. May is walking in front of the toy shop.",
        "step1Clips": [
          {
            "id": "A4T2_L1_C1",
            "start": 95,
            "end": 118,
            "scriptEn": "Who's that man? That's **Tom**. Is he **eating a burger**? Yes.",
            "optionsVi": [
              "Tom đang ngồi ăn bánh mì kẹp",
              "Tom đang chụp ảnh",
              "Tom đang chơi ô tô"
            ],
            "answerVi": "Tom đang ngồi ăn bánh mì kẹp"
          },
          {
            "id": "A4T2_L1_C2",
            "start": 118,
            "end": 139.68,
            "scriptEn": "There's my mum's friend **Alice** too. She's got **birds on her jacket**.",
            "optionsVi": [
              "Alice là cô gái đang tưới cây/đứng",
              "Alice đang chỉ con chó",
              "Alice đang đọc sách"
            ],
            "answerVi": "Alice là cô gái đang tưới cây/đứng"
          },
          {
            "id": "A4T2_L1_C3",
            "start": 139.68,
            "end": 160,
            "scriptEn": "What's the name of that girl? Her name's **Grace**. She's with her brother.",
            "optionsVi": [
              "Grace là bạn gái đang ôm thú cưng",
              "Grace đang đọc sách trên sofa",
              "Grace đang đi học"
            ],
            "answerVi": "Grace là bạn gái đang ôm thú cưng"
          },
          {
            "id": "A4T2_L1_C4",
            "start": 160,
            "end": 177,
            "scriptEn": "Can you see the boy with the **plane**? Yes. His name's **Mark**.",
            "optionsVi": [
              "Mark là người cầm máy ảnh/đứng bên phải",
              "Mark đang ăn chuối",
              "Mark đang chơi ô tô"
            ],
            "answerVi": "Mark là người cầm máy ảnh/đứng bên phải"
          },
          {
            "id": "A4T2_L1_C5",
            "start": 177,
            "end": 202.16,
            "scriptEn": "And do you know that woman? That's my teacher. Her name's **May**.",
            "optionsVi": [
              "May là bạn gái ngồi trên ghế sofa đọc sách",
              "May đang tưới cây",
              "May đang ăn bánh"
            ],
            "answerVi": "May là bạn gái ngồi trên ghế sofa đọc sách"
          }
        ],
        "questions": [
          {
            "id": "A4T2_L1_1",
            "type": "svg_match",
            "audioSegment": {
              "start": 95,
              "end": 118
            },
            "prompt": "Câu 1: Nối tên cho điểm **số 1** trên tranh",
            "script": "**Tom** is sitting and eating.",
            "answer": "Tom"
          },
          {
            "id": "A4T2_L1_2",
            "type": "svg_match",
            "audioSegment": {
              "start": 118,
              "end": 139.68
            },
            "prompt": "Câu 2: Nối tên cho điểm **số 2** trên tranh",
            "script": "**Alice** is the woman standing.",
            "answer": "Alice"
          },
          {
            "id": "A4T2_L1_3",
            "type": "svg_match",
            "audioSegment": {
              "start": 139.68,
              "end": 160
            },
            "prompt": "Câu 3: Nối tên cho điểm **số 3** trên tranh",
            "script": "**Grace** is the girl in the centre.",
            "answer": "Grace"
          },
          {
            "id": "A4T2_L1_4",
            "type": "svg_match",
            "audioSegment": {
              "start": 160,
              "end": 177
            },
            "prompt": "Câu 4: Nối tên cho điểm **số 4** trên tranh",
            "script": "**Mark** is the man on the right.",
            "answer": "Mark"
          },
          {
            "id": "A4T2_L1_5",
            "type": "svg_match",
            "audioSegment": {
              "start": 177,
              "end": 202.16
            },
            "prompt": "Câu 5: Nối tên cho điểm **số 5** trên tranh",
            "script": "**May** is on the sofa reading.",
            "answer": "May"
          }
        ]
      },
      {
        "part": 2,
        "title": "Part 2: Listen and write a name or a number",
        "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để điền Tên hoặc Số!",
        "audioUrl": "audio/auth4_t2_L_p2.mp3",
        "fallbackSpeech": "1. Candy (C-A-N-D-Y). 2. 15 years old. 3. Lemon Street (L-E-M-O-N). 4. 10 sisters. 5. Jump (J-U-M-P).",
        "step1Clips": [
          {
            "id": "A4T2_L2_C1",
            "start": 53,
            "end": 92.61,
            "scriptEn": "Has she got a name? Yes. Her name's **Candy**. **C-A-N-D-Y**.",
            "optionsVi": [
              "Quái vật tên là Candy (C-A-N-D-Y)",
              "Quái vật tên là Sandy (S-A-N-D-Y)",
              "Quái vật tên là Bill (B-I-L-L)"
            ],
            "answerVi": "Quái vật tên là Candy (C-A-N-D-Y)",
            "isNameSpelling": true,
            "spellWord": "Candy"
          },
          {
            "id": "A4T2_L2_C2",
            "start": 92.61,
            "end": 104,
            "scriptEn": "How old is your monster? She's **fifteen**.",
            "optionsVi": [
              "Quái vật 15 tuổi",
              "Quái vật 7 tuổi",
              "Quái vật 10 tuổi"
            ],
            "answerVi": "Quái vật 15 tuổi"
          },
          {
            "id": "A4T2_L2_C3",
            "start": 103.25,
            "end": 149,
            "scriptEn": "Where is the monster's school? In **Lemon** Street. **L-E-M-O-N**.",
            "optionsVi": [
              "Trường ở phố Lemon (L-E-M-O-N)",
              "Trường ở phố Lime (L-I-M-E)",
              "Trường ở phố Apple (A-P-P-L-E)"
            ],
            "answerVi": "Trường ở phố Lemon (L-E-M-O-N)",
            "isNameSpelling": true,
            "spellWord": "Lemon"
          },
          {
            "id": "A4T2_L2_C4",
            "start": 149.12,
            "end": 169.89,
            "scriptEn": "Has the monster got a big family? Yes. She's got **ten** sisters.",
            "optionsVi": [
              "Có 10 chị em gái",
              "Có 5 chị em gái",
              "Có 15 chị em gái"
            ],
            "answerVi": "Có 10 chị em gái"
          },
          {
            "id": "A4T2_L2_C5",
            "start": 169.89,
            "end": 192.21,
            "scriptEn": "What's her baby brother's name? **Jump**. **J-U-M-P**.",
            "optionsVi": [
              "Em trai tên là Jump (J-U-M-P)",
              "Em trai tên là Ben (B-E-N)",
              "Em trai tên là Sam (S-A-M)"
            ],
            "answerVi": "Em trai tên là Jump (J-U-M-P)",
            "isNameSpelling": true,
            "spellWord": "Jump"
          }
        ],
        "questions": [
          {
            "id": "A4T2_L2_1",
            "type": "input",
            "audioSegment": {
              "start": 53,
              "end": 92.61
            },
            "prompt": "1. What is the **monster's name**? _____",
            "script": "Her name's **Candy** (**C-A-N-D-Y**).",
            "answer": "Candy",
            "altAnswers": [
              "candy"
            ],
            "isNameSpelling": true,
            "spellWord": "Candy"
          },
          {
            "id": "A4T2_L2_2",
            "type": "input",
            "audioSegment": {
              "start": 92.61,
              "end": 104
            },
            "prompt": "2. How **old** is the monster? _____",
            "script": "She's **fifteen (15)**.",
            "answer": "15",
            "altAnswers": [
              "fifteen"
            ]
          },
          {
            "id": "A4T2_L2_3",
            "type": "input",
            "audioSegment": {
              "start": 103.25,
              "end": 149
            },
            "prompt": "3. Where is the **monster's school**? _____ Street",
            "script": "In **Lemon** Street (**L-E-M-O-N**).",
            "answer": "Lemon",
            "altAnswers": [
              "lemon"
            ],
            "isNameSpelling": true,
            "spellWord": "Lemon"
          },
          {
            "id": "A4T2_L2_4",
            "type": "input",
            "audioSegment": {
              "start": 149.12,
              "end": 169.89
            },
            "prompt": "4. How many **sisters** has the monster got? _____",
            "script": "She's got **ten (10)** sisters.",
            "answer": "10",
            "altAnswers": [
              "ten"
            ]
          },
          {
            "id": "A4T2_L2_5",
            "type": "input",
            "audioSegment": {
              "start": 169.89,
              "end": 192.21
            },
            "prompt": "5. What is the **baby brother's name**? _____",
            "script": "His name's **Jump** (**J-U-M-P**).",
            "answer": "Jump",
            "altAnswers": [
              "jump"
            ],
            "isNameSpelling": true,
            "spellWord": "Jump"
          }
        ]
      },
      {
        "part": 3,
        "title": "Part 3: Listen and tick (✓) the box",
        "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để chọn hình A, B hoặc C!",
        "audioUrl": "audio/auth4_t2_L_p3.mp3",
        "fallbackSpeech": "1. Pencils on desk next to computer. 2. Lucy wearing dress and shoes. 3. Hippos at the zoo. 4. Dan's mum talking on the phone. 5. Eva goes by car.",
        "step1Clips": [
          {
            "id": "A4T2_L3_C1",
            "start": 49,
            "end": 70.9,
            "scriptEn": "Put them next to the computer. The one on the bookcase? No, **the one on my desk**.",
            "optionsVi": [
              "Đặt bút chì trên bàn học cạnh máy tính",
              "Đặt trong tủ",
              "Đặt trên giá sách"
            ],
            "answerVi": "Đặt bút chì trên bàn học cạnh máy tính"
          },
          {
            "id": "A4T2_L3_C2",
            "start": 77.17,
            "end": 99.3,
            "scriptEn": "Lucy doesn't wear glasses. She's wearing a **dress**. And boots? No, **she's got shoes on**.",
            "optionsVi": [
              "Lucy mặc váy và đi giày (không đeo kính)",
              "Lucy đeo kính",
              "Lucy đi ủng"
            ],
            "answerVi": "Lucy mặc váy và đi giày (không đeo kính)"
          },
          {
            "id": "A4T2_L3_C3",
            "start": 103.92,
            "end": 133,
            "scriptEn": "Where are the lizards? They don't have those here. **But there are hippos there**.",
            "optionsVi": [
              "Ben nhìn thấy những con hà mã (hippos)",
              "Ben thấy thằn lằn (lizards)",
              "Ben thấy ngựa vằn (zebras)"
            ],
            "answerVi": "Ben nhìn thấy những con hà mã (hippos)"
          },
          {
            "id": "A4T2_L3_C4",
            "start": 140,
            "end": 162.42,
            "scriptEn": "Is she making dinner? No. Is she watching TV? No. **She's talking on the phone** to Grandpa.",
            "optionsVi": [
              "Mẹ của Dan đang nói chuyện điện thoại",
              "Mẹ đang nấu ăn",
              "Mẹ đang đọc sách"
            ],
            "answerVi": "Mẹ của Dan đang nói chuyện điện thoại"
          },
          {
            "id": "A4T2_L3_C5",
            "start": 170,
            "end": 190.62,
            "scriptEn": "I can't walk to school today. Go on your bike. It's at my friend's house. **Come with me in the car then**.",
            "optionsVi": [
              "Eva đi học bằng ô tô",
              "Eva đi xe đạp",
              "Eva đi bộ"
            ],
            "answerVi": "Eva đi học bằng ô tô"
          }
        ],
        "questions": [
          {
            "id": "A4T2_L3_1",
            "audioSegment": {
              "start": 49,
              "end": 70.9
            },
            "prompt": "1. Where can **Kim** put the pencils?",
            "optionImages": [
              {
                "letter": "A",
                "src": "images/scenes/auth4_t2_L_p3_q1_A.png"
              },
              {
                "letter": "B",
                "src": "images/scenes/auth4_t2_L_p3_q1_B.png"
              },
              {
                "letter": "C",
                "src": "images/scenes/auth4_t2_L_p3_q1_C.png"
              }
            ],
            "options": [
              "A",
              "B",
              "C"
            ],
            "answer": "C",
            "script": "Next to the computer **on my desk**."
          },
          {
            "id": "A4T2_L3_2",
            "audioSegment": {
              "start": 77.17,
              "end": 99.3
            },
            "prompt": "2. What is **Lucy** wearing?",
            "optionImages": [
              {
                "letter": "A",
                "src": "images/scenes/auth4_t2_L_p3_q2_A.png"
              },
              {
                "letter": "B",
                "src": "images/scenes/auth4_t2_L_p3_q2_B.png"
              },
              {
                "letter": "C",
                "src": "images/scenes/auth4_t2_L_p3_q2_C.png"
              }
            ],
            "options": [
              "A",
              "B",
              "C"
            ],
            "answer": "C",
            "script": "A **dress** and **shoes** (no glasses)."
          },
          {
            "id": "A4T2_L3_3",
            "audioSegment": {
              "start": 103.92,
              "end": 133
            },
            "prompt": "3. What animals can **Ben** see at the zoo today?",
            "optionImages": [
              {
                "letter": "A",
                "src": "images/scenes/auth4_t2_L_p3_q3_A.png"
              },
              {
                "letter": "B",
                "src": "images/scenes/auth4_t2_L_p3_q3_B.png"
              },
              {
                "letter": "C",
                "src": "images/scenes/auth4_t2_L_p3_q3_C.png"
              }
            ],
            "options": [
              "A",
              "B",
              "C"
            ],
            "answer": "C",
            "script": "There are **hippos** there."
          },
          {
            "id": "A4T2_L3_4",
            "audioSegment": {
              "start": 140,
              "end": 162.42
            },
            "prompt": "4. What is **Dan's mum** doing?",
            "optionImages": [
              {
                "letter": "A",
                "src": "images/scenes/auth4_t2_L_p3_q4_A.png"
              },
              {
                "letter": "B",
                "src": "images/scenes/auth4_t2_L_p3_q4_B.png"
              },
              {
                "letter": "C",
                "src": "images/scenes/auth4_t2_L_p3_q4_C.png"
              }
            ],
            "options": [
              "A",
              "B",
              "C"
            ],
            "answer": "C",
            "script": "She's **talking on the phone**."
          },
          {
            "id": "A4T2_L3_5",
            "audioSegment": {
              "start": 170,
              "end": 190.62
            },
            "prompt": "5. How can **Eva** go to school today?",
            "optionImages": [
              {
                "letter": "A",
                "src": "images/scenes/auth4_t2_L_p3_q5_A.png"
              },
              {
                "letter": "B",
                "src": "images/scenes/auth4_t2_L_p3_q5_B.png"
              },
              {
                "letter": "C",
                "src": "images/scenes/auth4_t2_L_p3_q5_C.png"
              }
            ],
            "options": [
              "A",
              "B",
              "C"
            ],
            "answer": "A",
            "script": "Come with me in the **car**."
          }
        ]
      },
      {
        "part": 4,
        "title": "Part 4: Listen and colour",
        "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để tô màu!",
        "audioUrl": "audio/auth4_t2_L_p4.mp3",
        "sceneKey": "auth4_t2_L_p4",
        "idPrefix": "A4T2_L4",
        "fallbackSpeech": "1. Green. 2. Yellow. 3. Pink. 4. Brown. 5. Blue.",
        "step1Clips": [
          {
            "id": "A4T2_L4_C1",
            "start": 52,
            "end": 78,
            "scriptEn": "Colour the boat **in the toy box** **green**.",
            "optionsVi": [
              "Tô màu xanh lá (green) chiếc thuyền trong hộp đồ chơi",
              "Tô màu vàng (yellow) cho hình số 1",
              "Tô màu đỏ (red) cho hình số 1"
            ],
            "answerVi": "Tô màu xanh lá (green) chiếc thuyền trong hộp đồ chơi"
          },
          {
            "id": "A4T2_L4_C2",
            "start": 88.86,
            "end": 123.54,
            "scriptEn": "Colour the boat **on the floor** **yellow**.",
            "optionsVi": [
              "Tô màu vàng (yellow) chiếc thuyền dưới sàn nhà",
              "Tô màu hồng (pink) cho hình số 2",
              "Tô màu nâu (brown) cho hình số 2"
            ],
            "answerVi": "Tô màu vàng (yellow) chiếc thuyền dưới sàn nhà"
          },
          {
            "id": "A4T2_L4_C3",
            "start": 122.74,
            "end": 158.27,
            "scriptEn": "Colour the boat **on the bed** **pink**.",
            "optionsVi": [
              "Tô màu hồng (pink) chiếc thuyền trên giường",
              "Tô màu xanh dương (blue) cho hình số 3",
              "Tô màu cam (orange) cho hình số 3"
            ],
            "answerVi": "Tô màu hồng (pink) chiếc thuyền trên giường"
          },
          {
            "id": "A4T2_L4_C4",
            "start": 157.47,
            "end": 191.95,
            "scriptEn": "Colour the boat **next to the lamp** **brown**.",
            "optionsVi": [
              "Tô màu nâu (brown) chiếc thuyền cạnh đèn ngủ",
              "Tô màu xanh lá (green) cho hình số 4",
              "Tô màu vàng (yellow) cho hình số 4"
            ],
            "answerVi": "Tô màu nâu (brown) chiếc thuyền cạnh đèn ngủ"
          },
          {
            "id": "A4T2_L4_C5",
            "start": 191.15,
            "end": 212,
            "scriptEn": "Colour the boat **on the desk** **blue**.",
            "optionsVi": [
              "Tô màu xanh dương (blue) chiếc thuyền trên bàn học",
              "Tô màu tím (purple) cho hình số 5",
              "Tô màu đỏ (red) cho hình số 5"
            ],
            "answerVi": "Tô màu xanh dương (blue) chiếc thuyền trên bàn học"
          }
        ],
        "questions": [
          {
            "id": "A4T2_L4_1",
            "type": "svg_colour",
            "audioSegment": {
              "start": 52,
              "end": 78
            },
            "prompt": "Câu 1: Tô màu chiếc thuyền **số 1** trên tranh",
            "script": "Colour the boat **in the toy box** **green**.",
            "answer": "green",
            "hintVi": "Chiếc thuyền trong hộp đồ chơi tô màu xanh lá (green)."
          },
          {
            "id": "A4T2_L4_2",
            "type": "svg_colour",
            "audioSegment": {
              "start": 88.86,
              "end": 123.54
            },
            "prompt": "Câu 2: Tô màu chiếc thuyền **số 2** trên tranh",
            "script": "Colour the boat **on the floor** **yellow**.",
            "answer": "yellow",
            "hintVi": "Chiếc thuyền dưới sàn tô màu vàng (yellow)."
          },
          {
            "id": "A4T2_L4_3",
            "type": "svg_colour",
            "audioSegment": {
              "start": 122.74,
              "end": 158.27
            },
            "prompt": "Câu 3: Tô màu chiếc thuyền **số 3** trên tranh",
            "script": "Colour the boat **on the bed** **pink**.",
            "answer": "pink",
            "hintVi": "Chiếc thuyền trên giường tô màu hồng (pink)."
          },
          {
            "id": "A4T2_L4_4",
            "type": "svg_colour",
            "audioSegment": {
              "start": 157.47,
              "end": 191.95
            },
            "prompt": "Câu 4: Tô màu chiếc thuyền **số 4** trên tranh",
            "script": "Colour the boat **next to the lamp** **brown**.",
            "answer": "brown",
            "hintVi": "Chiếc thuyền cạnh đèn ngủ tô màu nâu (brown)."
          },
          {
            "id": "A4T2_L4_5",
            "type": "svg_colour",
            "audioSegment": {
              "start": 191.15,
              "end": 212
            },
            "prompt": "Câu 5: Tô màu chiếc thuyền **số 5** trên tranh",
            "script": "Colour the boat **on the desk** **blue**.",
            "answer": "blue",
            "hintVi": "Chiếc thuyền trên bàn học tô màu xanh dương (blue)."
          }
        ]
      }
    ]
  },
  "readingWriting": {
    "parts": [
      {
        "part": 1,
        "title": "Part 1: Look and read. Put a tick (✓) or a cross (✗)",
        "instruction": "Nhìn tranh và đọc câu. Chọn Đúng (✓) hoặc Sai (✗).",
        "questions": [
          {
            "id": "A4T2_RW1_1",
            "type": "tickcross",
            "image": "images/scenes/auth4_t2_RW_p1_1.png",
            "prompt": "1. This is a nose.",
            "answer": "cross"
          },
          {
            "id": "A4T2_RW1_2",
            "type": "tickcross",
            "image": "images/scenes/auth4_t2_RW_p1_2.png",
            "prompt": "2. These are balloons.",
            "answer": "tick"
          },
          {
            "id": "A4T2_RW1_3",
            "type": "tickcross",
            "image": "images/scenes/auth4_t2_RW_p1_3.png",
            "prompt": "3. These are chairs.",
            "answer": "tick"
          },
          {
            "id": "A4T2_RW1_4",
            "type": "tickcross",
            "image": "images/scenes/auth4_t2_RW_p1_4.png",
            "prompt": "4. This is a jacket.",
            "answer": "cross"
          },
          {
            "id": "A4T2_RW1_5",
            "type": "tickcross",
            "image": "images/scenes/auth4_t2_RW_p1_5.png",
            "prompt": "5. This is a plane.",
            "answer": "tick"
          }
        ]
      },
      {
        "part": 2,
        "title": "Part 2: Look and read. Write YES or NO",
        "instruction": "Bước 1: Đọc hiểu nghĩa tiếng Việt từng câu (ẩn tranh). Đạt ≥80% sẽ mở khóa Bước 2 để nhìn tranh chọn YES / NO!",
        "sceneImage": "images/scenes/auth4_t2_RW_p2.png",
        "step1Title": "Bước 1 / 2: Hiểu nghĩa câu nhận định (chưa mở tranh)",
        "step2ButtonText": "Tiếp tục -> Mở khóa Bước 2: Nhìn tranh chọn YES/NO",
        "step1Prep": [
          {
            "id": "A4T2_RW2_P1",
            "promptEn": "The man has got a book.",
            "audioEn": "The man has got a book.",
            "optionsVi": [
              "Người đàn ông đang cầm một quyển sách.",
              "Người đàn ông đang chơi đàn ghi-ta.",
              "Người đàn ông đang ngủ."
            ],
            "answerVi": "Người đàn ông đang cầm một quyển sách."
          },
          {
            "id": "A4T2_RW2_P2",
            "promptEn": "There are five flowers on the table.",
            "audioEn": "There are five flowers on the table.",
            "optionsVi": [
              "Có năm bông hoa ở trên bàn.",
              "Có hai bông hoa trên ghế.",
              "Có năm quả táo trên bàn."
            ],
            "answerVi": "Có năm bông hoa ở trên bàn."
          },
          {
            "id": "A4T2_RW2_P3",
            "promptEn": "The baby is sleeping on the sofa.",
            "audioEn": "The baby is sleeping on the sofa.",
            "optionsVi": [
              "Em bé đang ngủ trên ghế sofa.",
              "Em bé đang chơi với mèo.",
              "Em bé đang khóc."
            ],
            "answerVi": "Em bé đang ngủ trên ghế sofa."
          },
          {
            "id": "A4T2_RW2_P4",
            "promptEn": "The cat is on the rug.",
            "audioEn": "The cat is on the rug.",
            "optionsVi": [
              "Con mèo đang ở trên tấm thảm.",
              "Con mèo đang ở trên bàn.",
              "Con mèo đang ở ngoài vườn."
            ],
            "answerVi": "Con mèo đang ở trên tấm thảm."
          },
          {
            "id": "A4T2_RW2_P5",
            "promptEn": "The clock is between the window and the mirror.",
            "audioEn": "The clock is between the window and the mirror.",
            "optionsVi": [
              "Chiếc đồng hồ ở giữa cửa sổ và cái gương.",
              "Chiếc đồng hồ ở dưới bàn.",
              "Chiếc đồng hồ ở trên ghế."
            ],
            "answerVi": "Chiếc đồng hồ ở giữa cửa sổ và cái gương."
          }
        ],
        "questions": [
          {
            "id": "A4T2_RW2_1",
            "type": "yesno",
            "prompt": "1. The man has got a book.",
            "answer": "yes"
          },
          {
            "id": "A4T2_RW2_2",
            "type": "yesno",
            "prompt": "2. There are five flowers on the table.",
            "answer": "yes"
          },
          {
            "id": "A4T2_RW2_3",
            "type": "yesno",
            "prompt": "3. The baby is sleeping on the sofa.",
            "answer": "yes"
          },
          {
            "id": "A4T2_RW2_4",
            "type": "yesno",
            "prompt": "4. The cat is on the rug.",
            "answer": "no"
          },
          {
            "id": "A4T2_RW2_5",
            "type": "yesno",
            "prompt": "5. The clock is between the window and the mirror.",
            "answer": "no"
          }
        ]
      },
      {
        "part": 3,
        "title": "Part 3: Look at the pictures. Look at the letters. Write the words",
        "instruction": "Nhìn hình và các chữ cái gợi ý, viết lại từ tiếng Anh đúng chính tả.",
        "questions": [
          {
            "id": "A4T2_RW3_1",
            "type": "input",
            "image": "images/scenes/auth4_t2_RW_p3_1.png",
            "prompt": "1. (r, s, e, i, f)",
            "answer": "fries"
          },
          {
            "id": "A4T2_RW3_2",
            "type": "input",
            "image": "images/scenes/auth4_t2_RW_p3_2.png",
            "prompt": "2. (e, b, d, a, r)",
            "answer": "bread"
          },
          {
            "id": "A4T2_RW3_3",
            "type": "input",
            "image": "images/scenes/auth4_t2_RW_p3_3.png",
            "prompt": "3. (s, g, e, a, r, p)",
            "answer": "grapes"
          },
          {
            "id": "A4T2_RW3_4",
            "type": "input",
            "image": "images/scenes/auth4_t2_RW_p3_4.png",
            "prompt": "4. (u, a, e, s, s, a, g)",
            "answer": "sausage"
          },
          {
            "id": "A4T2_RW3_5",
            "type": "input",
            "image": "images/scenes/auth4_t2_RW_p3_5.png",
            "prompt": "5. (m, o, w, e, e, l, r, a, t, n)",
            "answer": "watermelon"
          }
        ]
      },
      {
        "part": 4,
        "title": "Part 4: Read this. Choose a word from the box",
        "instruction": "Bước 1: Hiểu từ trong kho và nghĩa các câu trong bài. Đạt ≥80% sẽ mở khóa Bước 2 để gõ từ vào đoạn văn!",
        "step1Title": "Bước 1 / 2: Hiểu từ trong kho (1A) & câu ngữ cảnh (1B)",
        "step2ButtonText": "Tiếp tục -> Mở khóa Bước 2: Đọc đoạn văn và gõ từ",
        "step1Prep": [
          {
            "id": "A4T2_RW4_A1",
            "section": "1A",
            "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
            "promptEn": "jeans",
            "audioEn": "jeans",
            "optionsVi": [
              "quần bò (jeans)",
              "áo khoác (jacket)",
              "đôi giày (shoes)"
            ],
            "answerVi": "quần bò (jeans)"
          },
          {
            "id": "A4T2_RW4_A2",
            "section": "1A",
            "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
            "promptEn": "playground",
            "audioEn": "playground",
            "optionsVi": [
              "sân chơi",
              "phòng ngủ",
              "nhà bếp"
            ],
            "answerVi": "sân chơi"
          },
          {
            "id": "A4T2_RW4_A3",
            "section": "1A",
            "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
            "promptEn": "ice creams",
            "audioEn": "ice creams",
            "optionsVi": [
              "những cây kem",
              "quả lê",
              "bánh mì"
            ],
            "answerVi": "những cây kem"
          },
          {
            "id": "A4T2_RW4_A4",
            "section": "1A",
            "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
            "promptEn": "television",
            "audioEn": "television",
            "optionsVi": [
              "tivi",
              "máy tính",
              "đàn piano"
            ],
            "answerVi": "tivi"
          },
          {
            "id": "A4T2_RW4_A5",
            "section": "1A",
            "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
            "promptEn": "piano",
            "audioEn": "piano",
            "optionsVi": [
              "đàn piano",
              "máy bay trực thăng",
              "xe đạp"
            ],
            "answerVi": "đàn piano"
          },
          {
            "id": "A4T2_RW4_B1",
            "section": "1B",
            "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
            "promptEn": "He likes to wear T-shirts and (1) ___.",
            "audioEn": "He likes to wear T-shirts and.",
            "optionsVi": [
              "Cậu ấy thích mặc áo phông và quần bò.",
              "Cậu ấy thích đội mũ và đi ủng.",
              "Cậu ấy thích mặc váy."
            ],
            "answerVi": "Cậu ấy thích mặc áo phông và quần bò."
          },
          {
            "id": "A4T2_RW4_B2",
            "section": "1B",
            "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
            "promptEn": "We like to go to the (2) ___ on our bikes.",
            "audioEn": "We like to go to the on our bikes.",
            "optionsVi": [
              "Chúng mình thích đạp xe đến sân chơi.",
              "Chúng mình thích đi đến phòng tắm.",
              "Chúng mình thích đi lên máy bay."
            ],
            "answerVi": "Chúng mình thích đạp xe đến sân chơi."
          },
          {
            "id": "A4T2_RW4_B3",
            "section": "1B",
            "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
            "promptEn": "Then, we get (3) ___ – chocolate is our favourite!",
            "audioEn": "Then, we get – chocolate is our favourite!",
            "optionsVi": [
              "Sau đó chúng mình mua kem – vị sô-cô-la là món yêu thích!",
              "Sau đó chúng mình ăn hành tây.",
              "Sau đó chúng mình uống sữa."
            ],
            "answerVi": "Sau đó chúng mình mua kem – vị sô-cô-la là món yêu thích!"
          },
          {
            "id": "A4T2_RW4_B4",
            "section": "1B",
            "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
            "promptEn": "In the evening, we watch (4) ___ or talk to our friends.",
            "audioEn": "In the evening, we watch or talk to our friends.",
            "optionsVi": [
              "Buổi tối, chúng mình xem tivi hoặc nói chuyện với bạn.",
              "Buổi tối, chúng mình xem quả lê.",
              "Buổi tối, chúng mình đi bơi."
            ],
            "answerVi": "Buổi tối, chúng mình xem tivi hoặc nói chuyện với bạn."
          },
          {
            "id": "A4T2_RW4_B5",
            "section": "1B",
            "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
            "promptEn": "Nick likes playing the (5) ___ too. We love music.",
            "audioEn": "Nick likes playing the too. We love music.",
            "optionsVi": [
              "Nick cũng thích chơi đàn piano nữa. Chúng mình yêu âm nhạc.",
              "Nick cũng thích chơi bóng đá.",
              "Nick thích lái trực thăng."
            ],
            "answerVi": "Nick cũng thích chơi đàn piano nữa. Chúng mình yêu âm nhạc."
          }
        ],
        "wordBank": [
          {
            "word": "brothers",
            "image": "images/vocab/wb_auth4_t2_brothers.png",
            "isExample": true
          },
          {
            "word": "pear",
            "image": "images/vocab/wb_auth4_t2_pear.png"
          },
          {
            "word": "piano",
            "image": "images/vocab/wb_auth4_t2_piano.png"
          },
          {
            "word": "jeans",
            "image": "images/vocab/wb_auth4_t2_jeans.png"
          },
          {
            "word": "television",
            "image": "images/vocab/wb_auth4_t2_television.png"
          },
          {
            "word": "playground",
            "image": "images/vocab/wb_auth4_t2_playground.png"
          },
          {
            "word": "helicopter",
            "image": "images/vocab/wb_auth4_t2_helicopter.png"
          },
          {
            "word": "ice creams",
            "image": "images/vocab/wb_auth4_t2_ice_creams.png"
          }
        ],
        "passage": "This is my cousin Nick. Nick lives in my street with his mum, dad and two **(Ví dụ: brothers)**. He likes to wear T-shirts and **(1) ___**. We like to go to the **(2) ___** on our bikes. Then, we get **(3) ___** – chocolate is our favourite! In the evening, we watch **(4) ___** or talk to our friends on the computer. Nick likes playing the **(5) ___** too. We love music.",
        "questions": [
          {
            "id": "A4T2_RW4_1",
            "type": "input",
            "isWordBankInput": true,
            "prompt": "Chỗ trống (1)",
            "answer": "jeans"
          },
          {
            "id": "A4T2_RW4_2",
            "type": "input",
            "isWordBankInput": true,
            "prompt": "Chỗ trống (2)",
            "answer": "playground"
          },
          {
            "id": "A4T2_RW4_3",
            "type": "input",
            "isWordBankInput": true,
            "prompt": "Chỗ trống (3)",
            "answer": "ice creams"
          },
          {
            "id": "A4T2_RW4_4",
            "type": "input",
            "isWordBankInput": true,
            "prompt": "Chỗ trống (4)",
            "answer": "television"
          },
          {
            "id": "A4T2_RW4_5",
            "type": "input",
            "isWordBankInput": true,
            "prompt": "Chỗ trống (5)",
            "answer": "piano"
          }
        ]
      },
      {
        "part": 5,
        "title": "Part 5: Look at the pictures and read the questions. Write one-word answers",
        "instruction": "Bước 1: Hiểu nghĩa các câu hỏi. Đạt ≥80% sẽ mở khóa Bước 2 để xem 3 tranh câu chuyện và trả lời 1 từ!",
        "storyImages": [
          "images/scenes/auth4_t2_RW_p5_1.png",
          "images/scenes/auth4_t2_RW_p5_2.png",
          "images/scenes/auth4_t2_RW_p5_3.png"
        ],
        "step1Title": "Bước 1 / 2: Hiểu nghĩa câu hỏi trước khi xem tranh",
        "step1Prep": [
          {
            "id": "A4T2_RW5_P1",
            "promptEn": "What have the children got on their heads?",
            "audioEn": "What have the children got on their heads?",
            "optionsVi": [
              "Các bạn nhỏ đội gì trên đầu?",
              "Các bạn nhỏ đang cầm gì?",
              "Các bạn nhỏ đang đi giày gì?"
            ],
            "answerVi": "Các bạn nhỏ đội gì trên đầu?"
          },
          {
            "id": "A4T2_RW5_P2",
            "promptEn": "What is the boy standing on?",
            "audioEn": "What is the boy standing on?",
            "optionsVi": [
              "Cậu bé đang đứng trên cái gì?",
              "Cậu bé đang ngồi ở đâu?",
              "Cậu bé đang cầm gì?"
            ],
            "answerVi": "Cậu bé đang đứng trên cái gì?"
          },
          {
            "id": "A4T2_RW5_P3",
            "promptEn": "What is in the boy's hand?",
            "audioEn": "What is in the boy's hand?",
            "optionsVi": [
              "Có cái gì trong tay cậu bé?",
              "Cậu bé đang mặc gì?",
              "Con chó đang ở đâu?"
            ],
            "answerVi": "Có cái gì trong tay cậu bé?"
          },
          {
            "id": "A4T2_RW5_P4",
            "promptEn": "How many children are playing tennis now?",
            "audioEn": "How many children are playing tennis now?",
            "optionsVi": [
              "Bây giờ có bao nhiêu bạn nhỏ đang chơi quần vợt?",
              "Có bao nhiêu quả bóng?",
              "Có bao nhiêu cái cây?"
            ],
            "answerVi": "Bây giờ có bao nhiêu bạn nhỏ đang chơi quần vợt?"
          },
          {
            "id": "A4T2_RW5_P5",
            "promptEn": "Where is the boy's bag now?",
            "audioEn": "Where is the boy's bag now?",
            "optionsVi": [
              "Bây giờ chiếc túi của cậu bé ở đâu?",
              "Chiếc túi màu gì?",
              "Ai đang cầm túi?"
            ],
            "answerVi": "Bây giờ chiếc túi của cậu bé ở đâu?"
          }
        ],
        "questions": [
          {
            "id": "A4T2_RW5_1",
            "type": "input",
            "prompt": "1. What have the children got on their heads? (Picture 1) → baseball _____",
            "answer": "caps",
            "altAnswers": [
              "hats"
            ]
          },
          {
            "id": "A4T2_RW5_2",
            "type": "input",
            "prompt": "2. What is the boy standing on? (Picture 2) → a _____",
            "answer": "bench",
            "altAnswers": [
              "chair"
            ]
          },
          {
            "id": "A4T2_RW5_3",
            "type": "input",
            "prompt": "3. What is in the boy's hand? (Picture 2) → the _____",
            "answer": "ball",
            "altAnswers": [
              "hat"
            ]
          },
          {
            "id": "A4T2_RW5_4",
            "type": "input",
            "prompt": "4. How many children are playing tennis now? (Picture 3) → _____",
            "answer": "3",
            "altAnswers": [
              "three"
            ]
          },
          {
            "id": "A4T2_RW5_5",
            "type": "input",
            "prompt": "5. Where is the boy's bag now? (Picture 3) → under the _____",
            "answer": "tree",
            "altAnswers": [
              "bench"
            ]
          }
        ]
      }
    ]
  },
  "speaking": {
    "interactive": {
      "sceneImage": "images/scenes/auth4_t2_S_scene.png",
      "hotspots": {
        "dog": {
          "x": 17,
          "y": 74,
          "r": 10,
          "label": "the dog"
        },
        "tree": {
          "x": 11,
          "y": 45,
          "r": 12,
          "label": "the tree"
        },
        "cars": {
          "x": 80,
          "y": 32,
          "r": 10,
          "label": "the cars"
        },
        "birds": {
          "x": 48,
          "y": 25,
          "r": 11,
          "label": "the birds"
        },
        "woman": {
          "x": 21,
          "y": 39,
          "r": 10,
          "label": "the woman"
        },
        "boy": {
          "x": 36,
          "y": 56,
          "r": 11,
          "label": "the boy"
        },
        "chair": {
          "x": 81,
          "y": 70,
          "r": 9,
          "label": "the chair"
        },
        "kite": {
          "x": 88,
          "y": 76,
          "r": 8,
          "label": "the kite"
        },
        "bikes": {
          "x": 94,
          "y": 69,
          "r": 10,
          "label": "the bikes"
        }
      },
      "pointHotspotKeys": [
        "tree",
        "cars"
      ],
      "dropZones": {
        "under_chair": {
          "x": 81,
          "y": 78,
          "r": 13,
          "label": "dưới cái ghế"
        },
        "between_bikes": {
          "x": 92,
          "y": 69,
          "r": 13,
          "label": "giữa hai chiếc xe đạp"
        }
      },
      "part1Cards": [
        {
          "id": "jacket",
          "label": "jacket",
          "image": "images/scenes/obj_auth4_t2_jacket.png"
        },
        {
          "id": "helicopter",
          "label": "helicopter",
          "image": "images/scenes/obj_auth4_t2_helicopter.png"
        },
        {
          "id": "clock",
          "label": "clock",
          "image": "images/scenes/obj_auth4_t2_clock.png"
        },
        {
          "id": "tiger",
          "label": "tiger",
          "image": "images/scenes/obj_auth4_t2_tiger.png"
        },
        {
          "id": "guitar",
          "label": "guitar",
          "image": "images/scenes/obj_auth4_t2_guitar.png"
        },
        {
          "id": "egg",
          "label": "egg",
          "image": "images/scenes/obj_auth4_t2_egg.png"
        },
        {
          "id": "computer",
          "label": "computer",
          "image": "images/scenes/obj_auth4_t2_computer.png"
        },
        {
          "id": "ball",
          "label": "ball",
          "image": "images/scenes/obj_auth4_t2_ball.png"
        }
      ],
      "steps": [
        {
          "id": "SP_INTRO",
          "partLabel": "Mở đầu (Greeting)",
          "mode": "speak",
          "examinerEn": "Hello. My name's Jane. What's your name?",
          "questionVi": "Xin chào. Tên của cô là Jane. Tên của con là gì?",
          "backupEn": "Is your name Binh?",
          "evalType": "open",
          "topic": "name",
          "sampleAnswer": "My name's Binh."
        },
        {
          "id": "SP_P1_INTRO",
          "partLabel": "Part 1: Làm quen tranh",
          "mode": "scene_intro",
          "highlightKey": "dog",
          "examinerEn": "Look at this. This is a park. These children are playing tennis. Here's the dog.",
          "hintVi": "Nhìn tranh công viên: Đây là con chó."
        },
        {
          "id": "SP_P1_TREE",
          "partLabel": "Part 1: Chạm đồ vật 1/2",
          "mode": "point_scene",
          "targetKey": "tree",
          "examinerEn": "Where's the tree?",
          "questionVi": "Cái cây ở đâu?",
          "backupEn": "Is this the tree?",
          "hintVi": "Con hãy bấm chạm vào cái cây trên tranh nhé!"
        },
        {
          "id": "SP_P1_CARS",
          "partLabel": "Part 1: Chạm đồ vật 2/2",
          "mode": "point_scene",
          "targetKey": "cars",
          "examinerEn": "Where are the cars?",
          "questionVi": "Những chiếc ô tô ở đâu?",
          "backupEn": "Are these the cars?",
          "hintVi": "Con hãy bấm chạm vào những chiếc ô tô trên đường nhé!"
        },
        {
          "id": "SP_P1_JACKET",
          "partLabel": "Part 1: Thẻ đồ vật 1/2 – Jacket",
          "mode": "pick_and_place",
          "cardId": "jacket",
          "dropZoneKey": "under_chair",
          "pickExaminerEn": "Now look at these. Which is the jacket?",
          "pickHintVi": "Tìm và chạm đúng thẻ chiếc áo khoác (jacket) trong 8 thẻ.",
          "placeExaminerEn": "Now you put the jacket under the chair.",
          "placeBackupEn": "Where's the chair? Under the chair.",
          "placeHintVi": "Kéo thả thẻ chiếc áo khoác đặt dưới cái ghế."
        },
        {
          "id": "SP_P1_HELI",
          "partLabel": "Part 1: Thẻ đồ vật 2/2 – Helicopter",
          "mode": "pick_and_place",
          "cardId": "helicopter",
          "dropZoneKey": "between_bikes",
          "pickExaminerEn": "Which is the helicopter?",
          "pickHintVi": "Tìm và chạm đúng thẻ máy bay trực thăng (helicopter) trong 8 thẻ.",
          "placeExaminerEn": "Put the helicopter between the bikes.",
          "placeBackupEn": "Where are the bikes? Between the bikes.",
          "placeHintVi": "Kéo thả thẻ trực thăng đặt vào giữa hai chiếc xe đạp."
        },
        {
          "id": "SP_P2_BIRDS_1",
          "partLabel": "Part 2: Chi tiết tranh (Birds – Câu 1/3)",
          "mode": "scene_speak",
          "highlightKey": "birds",
          "examinerEn": "Now, what's this?",
          "questionVi": "Đây là con gì?",
          "backupEn": "Is it a bird?",
          "evalType": "fixed",
          "keywords": [
            "bird",
            "birds"
          ],
          "sampleAnswer": "It's a bird."
        },
        {
          "id": "SP_P2_BIRDS_2",
          "partLabel": "Part 2: Chi tiết tranh (Birds – Câu 2/3)",
          "mode": "scene_speak",
          "highlightKey": "birds",
          "examinerEn": "What colour is it?",
          "questionVi": "Nó màu gì?",
          "backupEn": "Is it blue? Black?",
          "evalType": "fixed",
          "keywords": [
            "black",
            "grey",
            "gray"
          ],
          "sampleAnswer": "It's black."
        },
        {
          "id": "SP_P2_BIRDS_3",
          "partLabel": "Part 2: Chi tiết tranh (Birds – Câu 3/3)",
          "mode": "scene_speak",
          "highlightKey": "birds",
          "examinerEn": "How many birds are there?",
          "questionVi": "Có bao nhiêu con chim?",
          "backupEn": "Are there two? Three?",
          "evalType": "fixed",
          "keywords": [
            "three",
            "3"
          ],
          "sampleAnswer": "There are three birds."
        },
        {
          "id": "SP_P2_WOMAN",
          "partLabel": "Part 2: Chi tiết tranh (Woman)",
          "mode": "scene_speak",
          "highlightKey": "woman",
          "examinerEn": "What's the woman doing?",
          "questionVi": "Người phụ nữ đang làm gì?",
          "backupEn": "Is she drinking?",
          "evalType": "fixed",
          "keywords": [
            "drink",
            "drinking",
            "sitting",
            "water"
          ],
          "sampleAnswer": "She's drinking."
        },
        {
          "id": "SP_P2_BOY",
          "partLabel": "Part 2: Chi tiết tranh (Boy)",
          "mode": "scene_speak",
          "highlightKey": "boy",
          "examinerEn": "Tell me about the boy.",
          "questionVi": "Hãy kể cho cô về cậu bé.",
          "backupEn": "What's he doing? What's he wearing?",
          "evalType": "fixed",
          "keywords": [
            "playing",
            "tennis",
            "shorts",
            "t-shirt",
            "cap",
            "blue",
            "boy",
            "he"
          ],
          "sampleAnswer": "He's playing tennis. He's wearing shorts."
        },
        {
          "id": "SP_P3_TIGER_1",
          "partLabel": "Part 3.1: Object Card – Tiger (1/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t2_tiger.png",
          "examinerEn": "What's this?",
          "questionVi": "Đây là con gì?",
          "backupEn": "Is it a tiger?",
          "evalType": "fixed",
          "keywords": [
            "tiger"
          ],
          "sampleAnswer": "It's a tiger."
        },
        {
          "id": "SP_P3_TIGER_2",
          "partLabel": "Part 3.1: Object Card – Tiger (2/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t2_tiger.png",
          "examinerEn": "Do you like tigers?",
          "questionVi": "Con có thích hổ không?",
          "backupEn": "Yes or no?",
          "evalType": "open",
          "topic": "yesno",
          "sampleAnswer": "Yes, I do."
        },
        {
          "id": "SP_P3_TIGER_3",
          "partLabel": "Part 3.1: Object Card – Tiger (3/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t2_tiger.png",
          "examinerEn": "What's your favourite animal?",
          "questionVi": "Con vật yêu thích của con là gì?",
          "backupEn": "Is it a monkey?",
          "evalType": "open",
          "topic": "animal",
          "sampleAnswer": "My favourite animal is a monkey."
        },
        {
          "id": "SP_P3_GUITAR_1",
          "partLabel": "Part 3.2: Object Card – Guitar (1/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t2_guitar.png",
          "examinerEn": "What's this?",
          "questionVi": "Đây là cái gì?",
          "backupEn": "Is it a guitar?",
          "evalType": "fixed",
          "keywords": [
            "guitar"
          ],
          "sampleAnswer": "It's a guitar."
        },
        {
          "id": "SP_P3_GUITAR_2",
          "partLabel": "Part 3.2: Object Card – Guitar (2/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t2_guitar.png",
          "examinerEn": "Have you got a guitar?",
          "questionVi": "Con có đàn ghi-ta không?",
          "backupEn": "Yes or no?",
          "evalType": "open",
          "topic": "yesno",
          "sampleAnswer": "No, I haven't."
        },
        {
          "id": "SP_P3_GUITAR_3",
          "partLabel": "Part 3.2: Object Card – Guitar (3/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t2_guitar.png",
          "examinerEn": "What colour is this guitar?",
          "questionVi": "Cây đàn ghi-ta này màu gì?",
          "backupEn": "Is this guitar blue?",
          "evalType": "fixed",
          "keywords": [
            "blue",
            "brown",
            "orange",
            "yellow"
          ],
          "sampleAnswer": "It's blue."
        },
        {
          "id": "SP_P3_EGG_1",
          "partLabel": "Part 3.3: Object Card – Egg (1/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t2_egg.png",
          "examinerEn": "What's this?",
          "questionVi": "Đây là cái gì?",
          "backupEn": "Is it an egg?",
          "evalType": "fixed",
          "keywords": [
            "egg"
          ],
          "sampleAnswer": "It's an egg."
        },
        {
          "id": "SP_P3_EGG_2",
          "partLabel": "Part 3.3: Object Card – Egg (2/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t2_egg.png",
          "examinerEn": "Do you eat eggs?",
          "questionVi": "Con có ăn trứng không?",
          "backupEn": "Yes or no?",
          "evalType": "open",
          "topic": "yesno",
          "sampleAnswer": "Yes, I do."
        },
        {
          "id": "SP_P3_EGG_3",
          "partLabel": "Part 3.3: Object Card – Egg (3/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t2_egg.png",
          "examinerEn": "What do you have for breakfast?",
          "questionVi": "Bữa sáng con ăn gì?",
          "backupEn": "Do you eat bread for breakfast?",
          "evalType": "open",
          "topic": "food",
          "sampleAnswer": "I eat bread and eggs."
        },
        {
          "id": "SP_P3_COMP_1",
          "partLabel": "Part 3.4: Object Card – Computer (1/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t2_computer.png",
          "examinerEn": "What's this?",
          "questionVi": "Đây là cái gì?",
          "backupEn": "Is it a computer?",
          "evalType": "fixed",
          "keywords": [
            "computer"
          ],
          "sampleAnswer": "It's a computer."
        },
        {
          "id": "SP_P3_COMP_2",
          "partLabel": "Part 3.4: Object Card – Computer (2/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t2_computer.png",
          "examinerEn": "Are there computers in your school?",
          "questionVi": "Trường con có máy tính không?",
          "backupEn": "Yes or no?",
          "evalType": "open",
          "topic": "yesno",
          "sampleAnswer": "Yes, there are."
        },
        {
          "id": "SP_P3_COMP_3",
          "partLabel": "Part 3.4: Object Card – Computer (3/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t2_computer.png",
          "examinerEn": "What can you do on a computer?",
          "questionVi": "Con có thể làm gì trên máy tính?",
          "backupEn": "Can you play games on a computer?",
          "evalType": "open",
          "topic": "hobby",
          "sampleAnswer": "I can play games."
        },
        {
          "id": "SP_P4_1",
          "partLabel": "Part 4: Câu hỏi cá nhân (1/3)",
          "mode": "speak",
          "examinerEn": "Now, how old are you?",
          "questionVi": "Con bao nhiêu tuổi?",
          "backupEn": "Are you eight? Nine?",
          "evalType": "open",
          "topic": "age",
          "sampleAnswer": "I'm nine years old."
        },
        {
          "id": "SP_P4_2",
          "partLabel": "Part 4: Câu hỏi cá nhân (2/3)",
          "mode": "speak",
          "examinerEn": "Where do you live?",
          "questionVi": "Con sống ở đâu?",
          "backupEn": "Do you live in Hanoi?",
          "evalType": "open",
          "topic": "place",
          "sampleAnswer": "I live in Hanoi."
        },
        {
          "id": "SP_P4_3",
          "partLabel": "Part 4: Câu hỏi cá nhân (3/3)",
          "mode": "speak",
          "examinerEn": "What's your favourite sport?",
          "questionVi": "Môn thể thao yêu thích của con là gì?",
          "backupEn": "Is your favourite sport football?",
          "evalType": "open",
          "topic": "sport",
          "sampleAnswer": "My favourite sport is football."
        },
        {
          "id": "SP_END",
          "partLabel": "Hoàn thành bài thi Nói",
          "mode": "finish",
          "examinerEn": "OK. Thank you. Goodbye!",
          "hintVi": "Tuyệt vời! Con đã hoàn thành trọn vẹn bài thi Speaking Test 2!"
        }
      ]
    },
    "parts": [
      {
        "part": 1,
        "title": "Part 1: Park Scene & Object Cards",
        "questions": [
          {
            "id": "A4T2_S1",
            "prompt": "Where's the tree/cars? Put the jacket under the chair & helicopter between the bikes.",
            "sampleAnswer": "Here it is."
          }
        ]
      },
      {
        "part": 2,
        "title": "Part 2: Questions about Park Scene",
        "questions": [
          {
            "id": "A4T2_S2",
            "prompt": "What's this? (black birds) / What's the woman doing? / Tell me about the boy.",
            "sampleAnswer": "They are black birds. She's drinking. He's playing tennis."
          }
        ]
      },
      {
        "part": 3,
        "title": "Part 3: Object Cards",
        "questions": [
          {
            "id": "A4T2_S3",
            "prompt": "Tiger / Guitar / Egg / Computer",
            "sampleAnswer": "It's a tiger. My favourite animal is a monkey."
          }
        ]
      },
      {
        "part": 4,
        "title": "Part 4: Personal Questions",
        "questions": [
          {
            "id": "A4T2_S4",
            "prompt": "How old are you? / Where do you live? / Favourite sport?",
            "sampleAnswer": "Nine. Hanoi. Football."
          }
        ]
      }
    ]
  }
};

window.AUTH4_TEST_3 = {
  "id": "AUTH4_T3",
  "series": "Authentic Starters 4 (2022)",
  "seriesKey": "authentic_4",
  "name": "Authentic Starters 4 – Test 3 (Full MP3 + 2D chuẩn gốc)",
  "subtitle": "Grandpa's Garden • Hugo's Basketball • Living Room Ducks • Ben's Pet • Zoo Speaking",
  "badge": "⭐ Chuẩn MP3 gốc",
  "listening": {
    "parts": [
      {
        "part": 1,
        "title": "Part 1: Listen and draw lines",
        "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để nối tên 5 bạn nhỏ!",
        "audioUrl": "audio/auth4_t3_L_p1.mp3",
        "sceneKey": "auth4_t3_L_p1",
        "idPrefix": "A4T3_L1",
        "fallbackSpeech": "1. Ben is counting the fish. 2. Lucy is drawing flowers. 3. Eva is on the skateboard. 4. Tom has a tennis racket. 5. Pat is sleeping.",
        "step1Clips": [
          {
            "id": "A4T3_L1_C1",
            "start": 92,
            "end": 113,
            "scriptEn": "Who's the boy next to the water? That's **Ben**. He's **counting the fish**.",
            "optionsVi": [
              "Ben là cậu bé ngồi với chú chó dưới cỏ",
              "Ben đang trèo cây",
              "Ben đang tưới hoa"
            ],
            "answerVi": "Ben là cậu bé ngồi với chú chó dưới cỏ"
          },
          {
            "id": "A4T3_L1_C2",
            "start": 113,
            "end": 132.42,
            "scriptEn": "And that's **Lucy**. She's got some paper and crayons. Is she **drawing the flowers**? Yes.",
            "optionsVi": [
              "Lucy là bạn gái đang tưới/chăm hoa",
              "Lucy đang ăn bánh",
              "Lucy đang vẫy tay"
            ],
            "answerVi": "Lucy là bạn gái đang tưới/chăm hoa"
          },
          {
            "id": "A4T3_L1_C3",
            "start": 132.42,
            "end": 155.66,
            "scriptEn": "What's that girl's name? That's **Eva**.",
            "optionsVi": [
              "Eva là bạn nhỏ đang trèo trên cây",
              "Eva đang ngồi bàn",
              "Eva đang cầm cốc nước"
            ],
            "answerVi": "Eva là bạn nhỏ đang trèo trên cây"
          },
          {
            "id": "A4T3_L1_C4",
            "start": 154.86,
            "end": 173,
            "scriptEn": "That's **Tom**. Does **Tom** play a lot of tennis? Yes.",
            "optionsVi": [
              "Tom là cậu bé/người đứng cạnh bàn cầm ly nước",
              "Tom là người đàn ông vẫy tay",
              "Tom là bạn gái ở bàn"
            ],
            "answerVi": "Tom là cậu bé/người đứng cạnh bàn cầm ly nước"
          },
          {
            "id": "A4T3_L1_C5",
            "start": 173,
            "end": 186.67,
            "scriptEn": "And look there. That's my friend **Pat**.",
            "optionsVi": [
              "Pat là người đàn ông đang đứng vẫy tay",
              "Pat đang ngồi trên cỏ",
              "Pat đang tưới cây"
            ],
            "answerVi": "Pat là người đàn ông đang đứng vẫy tay"
          }
        ],
        "questions": [
          {
            "id": "A4T3_L1_1",
            "type": "svg_match",
            "audioSegment": {
              "start": 92,
              "end": 113
            },
            "prompt": "Câu 1: Nối tên cho điểm **số 1** trên tranh",
            "script": "**Ben** is sitting on the grass.",
            "answer": "Ben"
          },
          {
            "id": "A4T3_L1_2",
            "type": "svg_match",
            "audioSegment": {
              "start": 113,
              "end": 132.42
            },
            "prompt": "Câu 2: Nối tên cho điểm **số 2** trên tranh",
            "script": "**Lucy** is near the flowers.",
            "answer": "Lucy"
          },
          {
            "id": "A4T3_L1_3",
            "type": "svg_match",
            "audioSegment": {
              "start": 132.42,
              "end": 155.66
            },
            "prompt": "Câu 3: Nối tên cho điểm **số 3** trên tranh",
            "script": "**Eva** is on the tree.",
            "answer": "Eva"
          },
          {
            "id": "A4T3_L1_4",
            "type": "svg_match",
            "audioSegment": {
              "start": 154.86,
              "end": 173
            },
            "prompt": "Câu 4: Nối tên cho điểm **số 4** trên tranh",
            "script": "**Tom** is standing next to the table.",
            "answer": "Tom"
          },
          {
            "id": "A4T3_L1_5",
            "type": "svg_match",
            "audioSegment": {
              "start": 173,
              "end": 186.67
            },
            "prompt": "Câu 5: Nối tên cho điểm **số 5** trên tranh",
            "script": "**Pat** is waving.",
            "answer": "Pat"
          }
        ]
      },
      {
        "part": 2,
        "title": "Part 2: Listen and write a name or a number",
        "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để điền Tên hoặc Số!",
        "audioUrl": "audio/auth4_t3_L_p2.mp3",
        "fallbackSpeech": "1. Ball (B-A-L-L). 2. Mouse Street (M-O-U-S-E). 3. House 19. 4. Nick (N-I-C-K). 5. 10 years old.",
        "step1Clips": [
          {
            "id": "A4T3_L2_C1",
            "start": 60.54,
            "end": 75.34,
            "scriptEn": "What's your family name, Hugo? It's **Ball**. **B-A-L-L**.",
            "optionsVi": [
              "Họ của Hugo là Ball (B-A-L-L)",
              "Họ là Hall (H-A-L-L)",
              "Họ là Tall (T-A-L-L)"
            ],
            "answerVi": "Họ của Hugo là Ball (B-A-L-L)",
            "isNameSpelling": true,
            "spellWord": "Ball"
          },
          {
            "id": "A4T3_L2_C2",
            "start": 75.34,
            "end": 104.66,
            "scriptEn": "Where do you live, Hugo? In **Mouse** Street. **M-O-U-S-E**.",
            "optionsVi": [
              "Sống ở phố Mouse (M-O-U-S-E)",
              "Sống ở phố House (H-O-U-S-E)",
              "Sống ở phố Cat (C-A-T)"
            ],
            "answerVi": "Sống ở phố Mouse (M-O-U-S-E)",
            "isNameSpelling": true,
            "spellWord": "Mouse"
          },
          {
            "id": "A4T3_L2_C3",
            "start": 103.86,
            "end": 126,
            "scriptEn": "What's the number of your house? It's **nineteen**.",
            "optionsVi": [
              "Nhà số 19",
              "Nhà số 9",
              "Nhà số 10"
            ],
            "answerVi": "Nhà số 19"
          },
          {
            "id": "A4T3_L2_C4",
            "start": 126,
            "end": 149,
            "scriptEn": "My friend wants to play basketball too. What's his name? It's **Nick**. **N-I-C-K**.",
            "optionsVi": [
              "Bạn tên là Nick (N-I-C-K)",
              "Bạn tên là Rick (R-I-C-K)",
              "Bạn tên là Mark (M-A-R-K)"
            ],
            "answerVi": "Bạn tên là Nick (N-I-C-K)",
            "isNameSpelling": true,
            "spellWord": "Nick"
          },
          {
            "id": "A4T3_L2_C5",
            "start": 149,
            "end": 173,
            "scriptEn": "How old is your friend? He's **ten**.",
            "optionsVi": [
              "Bạn ấy 10 tuổi",
              "Bạn ấy 9 tuổi",
              "Bạn ấy 11 tuổi"
            ],
            "answerVi": "Bạn ấy 10 tuổi"
          }
        ],
        "questions": [
          {
            "id": "A4T3_L2_1",
            "type": "input",
            "audioSegment": {
              "start": 60.54,
              "end": 75.34
            },
            "prompt": "1. What is Hugo's **family name**? _____",
            "script": "It's **Ball** (**B-A-L-L**).",
            "answer": "Ball",
            "altAnswers": [
              "ball"
            ],
            "isNameSpelling": true,
            "spellWord": "Ball"
          },
          {
            "id": "A4T3_L2_2",
            "type": "input",
            "audioSegment": {
              "start": 75.34,
              "end": 104.66
            },
            "prompt": "2. Where does Hugo **live**? _____ Street",
            "script": "In **Mouse** Street (**M-O-U-S-E**).",
            "answer": "Mouse",
            "altAnswers": [
              "mouse"
            ],
            "isNameSpelling": true,
            "spellWord": "Mouse"
          },
          {
            "id": "A4T3_L2_3",
            "type": "input",
            "audioSegment": {
              "start": 103.86,
              "end": 126
            },
            "prompt": "3. What is the **number** of Hugo's house? _____",
            "script": "It's **nineteen (19)**.",
            "answer": "19",
            "altAnswers": [
              "nineteen"
            ]
          },
          {
            "id": "A4T3_L2_4",
            "type": "input",
            "audioSegment": {
              "start": 126,
              "end": 149
            },
            "prompt": "4. What is the **name** of Hugo's friend? _____",
            "script": "It's **Nick** (**N-I-C-K**).",
            "answer": "Nick",
            "altAnswers": [
              "nick"
            ],
            "isNameSpelling": true,
            "spellWord": "Nick"
          },
          {
            "id": "A4T3_L2_5",
            "type": "input",
            "audioSegment": {
              "start": 149,
              "end": 173
            },
            "prompt": "5. How **old** is Hugo's friend? _____",
            "script": "He's **ten (10)**.",
            "answer": "10",
            "altAnswers": [
              "ten"
            ]
          }
        ]
      },
      {
        "part": 3,
        "title": "Part 3: Listen and tick (✓) the box",
        "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để chọn hình A, B hoặc C!",
        "audioUrl": "audio/auth4_t3_L_p3.mp3",
        "fallbackSpeech": "1. Football boots in the hall next to the door. 2. Learning about crocodiles. 3. Dan's bike is brother's old bike. 4. Dad, his sister and grandma in photo. 5. Dog has got orange carrot.",
        "step1Clips": [
          {
            "id": "A4T3_L3_C1",
            "start": 50,
            "end": 69.38,
            "scriptEn": "Are they under your bed? No, and they're not in the kitchen. **They're in the hall next to the door**.",
            "optionsVi": [
              "Giày đá bóng ở hành lang cạnh cửa ra vào",
              "Giày ở dưới gầm giường",
              "Giày ở trong bếp"
            ],
            "answerVi": "Giày đá bóng ở hành lang cạnh cửa ra vào"
          },
          {
            "id": "A4T3_L3_C2",
            "start": 75.23,
            "end": 103.14,
            "scriptEn": "Are they learning about monkeys? No. The teacher's telling them about **crocodiles** today.",
            "optionsVi": [
              "Các bạn nhỏ học về cá sấu",
              "Học về voi",
              "Học về khỉ"
            ],
            "answerVi": "Các bạn nhỏ học về cá sấu"
          },
          {
            "id": "A4T3_L3_C3",
            "start": 107.79,
            "end": 138.78,
            "scriptEn": "That bike's very small. I've got **my brother's dirty old bike**, but it's great.",
            "optionsVi": [
              "Xe đạp cũ nhưng to của anh trai Dan",
              "Xe ba bánh nhỏ",
              "Xe đạp đỏ mới tinh"
            ],
            "answerVi": "Xe đạp cũ nhưng to của anh trai Dan"
          },
          {
            "id": "A4T3_L3_C4",
            "start": 138.78,
            "end": 163.63,
            "scriptEn": "It's Dad, **with his sister** and **your grandma** wearing a beautiful hat.",
            "optionsVi": [
              "Bố, em gái của bố và bà (đội mũ)",
              "Hai bạn gái và bà",
              "Hai bạn trai và bà"
            ],
            "answerVi": "Bố, em gái của bố và bà (đội mũ)"
          },
          {
            "id": "A4T3_L3_C5",
            "start": 168.32,
            "end": 195,
            "scriptEn": "What's the dog playing with? It's **orange**. (A carrot!)",
            "optionsVi": [
              "Con chó đang ngậm củ cà rốt màu cam",
              "Ngậm bút chì vàng",
              "Ngậm thước gỗ"
            ],
            "answerVi": "Con chó đang ngậm củ cà rốt màu cam"
          }
        ],
        "questions": [
          {
            "id": "A4T3_L3_1",
            "audioSegment": {
              "start": 50,
              "end": 69.38
            },
            "prompt": "1. Where are **Mark's football boots**?",
            "optionImages": [
              {
                "letter": "A",
                "src": "images/scenes/auth4_t3_L_p3_q1_A.png"
              },
              {
                "letter": "B",
                "src": "images/scenes/auth4_t3_L_p3_q1_B.png"
              },
              {
                "letter": "C",
                "src": "images/scenes/auth4_t3_L_p3_q1_C.png"
              }
            ],
            "options": [
              "A",
              "B",
              "C"
            ],
            "answer": "A",
            "script": "In the **hall next to the door**."
          },
          {
            "id": "A4T3_L3_2",
            "audioSegment": {
              "start": 75.23,
              "end": 103.14
            },
            "prompt": "2. What animals are the **children learning about** today?",
            "optionImages": [
              {
                "letter": "A",
                "src": "images/scenes/auth4_t3_L_p3_q2_A.png"
              },
              {
                "letter": "B",
                "src": "images/scenes/auth4_t3_L_p3_q2_B.png"
              },
              {
                "letter": "C",
                "src": "images/scenes/auth4_t3_L_p3_q2_C.png"
              }
            ],
            "options": [
              "A",
              "B",
              "C"
            ],
            "answer": "B",
            "script": "About **crocodiles**."
          },
          {
            "id": "A4T3_L3_3",
            "audioSegment": {
              "start": 107.79,
              "end": 138.78
            },
            "prompt": "3. Which is **Dan's bike**?",
            "optionImages": [
              {
                "letter": "A",
                "src": "images/scenes/auth4_t3_L_p3_q3_A.png"
              },
              {
                "letter": "B",
                "src": "images/scenes/auth4_t3_L_p3_q3_B.png"
              },
              {
                "letter": "C",
                "src": "images/scenes/auth4_t3_L_p3_q3_C.png"
              }
            ],
            "options": [
              "A",
              "B",
              "C"
            ],
            "answer": "C",
            "script": "My **brother's dirty old bike**."
          },
          {
            "id": "A4T3_L3_4",
            "audioSegment": {
              "start": 138.78,
              "end": 163.63
            },
            "prompt": "4. Who is in the **photo**?",
            "optionImages": [
              {
                "letter": "A",
                "src": "images/scenes/auth4_t3_L_p3_q4_A.png"
              },
              {
                "letter": "B",
                "src": "images/scenes/auth4_t3_L_p3_q4_B.png"
              },
              {
                "letter": "C",
                "src": "images/scenes/auth4_t3_L_p3_q4_C.png"
              }
            ],
            "options": [
              "A",
              "B",
              "C"
            ],
            "answer": "A",
            "script": "**Dad, his sister and grandma**."
          },
          {
            "id": "A4T3_L3_5",
            "audioSegment": {
              "start": 168.32,
              "end": 195
            },
            "prompt": "5. What has the **dog** got in its mouth?",
            "optionImages": [
              {
                "letter": "A",
                "src": "images/scenes/auth4_t3_L_p3_q5_A.png"
              },
              {
                "letter": "B",
                "src": "images/scenes/auth4_t3_L_p3_q5_B.png"
              },
              {
                "letter": "C",
                "src": "images/scenes/auth4_t3_L_p3_q5_C.png"
              }
            ],
            "options": [
              "A",
              "B",
              "C"
            ],
            "answer": "A",
            "script": "An **orange carrot**."
          }
        ]
      },
      {
        "part": 4,
        "title": "Part 4: Listen and colour",
        "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để tô màu!",
        "audioUrl": "audio/auth4_t3_L_p4.mp3",
        "sceneKey": "auth4_t3_L_p4",
        "idPrefix": "A4T3_L4",
        "fallbackSpeech": "1. Purple. 2. Yellow. 3. Brown. 4. Red. 5. Grey.",
        "step1Clips": [
          {
            "id": "A4T3_L4_C1",
            "start": 51.34,
            "end": 80,
            "scriptEn": "Colour the frog **in the bookcase** **purple**.",
            "optionsVi": [
              "Tô màu tím (purple) chú ếch trong tủ sách",
              "Tô màu vàng (yellow) cho hình số 1",
              "Tô màu xanh lá (green) cho hình số 1"
            ],
            "answerVi": "Tô màu tím (purple) chú ếch trong tủ sách"
          },
          {
            "id": "A4T3_L4_C2",
            "start": 86.8,
            "end": 115,
            "scriptEn": "Colour the frog **under the armchair** **yellow**.",
            "optionsVi": [
              "Tô màu vàng (yellow) chú ếch dưới ghế bành",
              "Tô màu nâu (brown) cho hình số 2",
              "Tô màu đỏ (red) cho hình số 2"
            ],
            "answerVi": "Tô màu vàng (yellow) chú ếch dưới ghế bành"
          },
          {
            "id": "A4T3_L4_C3",
            "start": 122.48,
            "end": 154,
            "scriptEn": "Colour the frog **on the sofa** **brown**.",
            "optionsVi": [
              "Tô màu nâu (brown) chú ếch trên ghế sofa",
              "Tô màu xám (grey) cho hình số 3",
              "Tô màu tím (purple) cho hình số 3"
            ],
            "answerVi": "Tô màu nâu (brown) chú ếch trên ghế sofa"
          },
          {
            "id": "A4T3_L4_C4",
            "start": 154,
            "end": 172.24,
            "scriptEn": "Colour the frog **in front of the TV** **red**.",
            "optionsVi": [
              "Tô màu đỏ (red) chú ếch trước tivi",
              "Tô màu vàng (yellow) cho hình số 4",
              "Tô màu xanh lá (green) cho hình số 4"
            ],
            "answerVi": "Tô màu đỏ (red) chú ếch trước tivi"
          },
          {
            "id": "A4T3_L4_C5",
            "start": 172.24,
            "end": 202,
            "scriptEn": "Colour the frog **on the rug** **grey**.",
            "optionsVi": [
              "Tô màu xám (grey) chú ếch trên tấm thảm",
              "Tô màu nâu (brown) cho hình số 5",
              "Tô màu tím (purple) cho hình số 5"
            ],
            "answerVi": "Tô màu xám (grey) chú ếch trên tấm thảm"
          }
        ],
        "questions": [
          {
            "id": "A4T3_L4_1",
            "type": "svg_colour",
            "audioSegment": {
              "start": 51.34,
              "end": 80
            },
            "prompt": "Câu 1: Tô màu chú ếch **số 1** trên tranh",
            "script": "Colour the frog **in the bookcase** **purple**.",
            "answer": "purple",
            "hintVi": "Chú ếch trong tủ sách tô màu tím (purple)."
          },
          {
            "id": "A4T3_L4_2",
            "type": "svg_colour",
            "audioSegment": {
              "start": 86.8,
              "end": 115
            },
            "prompt": "Câu 2: Tô màu chú ếch **số 2** trên tranh",
            "script": "Colour the frog **under the armchair** **yellow**.",
            "answer": "yellow",
            "hintVi": "Chú ếch dưới ghế bành tô màu vàng (yellow)."
          },
          {
            "id": "A4T3_L4_3",
            "type": "svg_colour",
            "audioSegment": {
              "start": 122.48,
              "end": 154
            },
            "prompt": "Câu 3: Tô màu chú ếch **số 3** trên tranh",
            "script": "Colour the frog **on the sofa** **brown**.",
            "answer": "brown",
            "hintVi": "Chú ếch trên ghế sofa tô màu nâu (brown)."
          },
          {
            "id": "A4T3_L4_4",
            "type": "svg_colour",
            "audioSegment": {
              "start": 154,
              "end": 172.24
            },
            "prompt": "Câu 4: Tô màu chú ếch **số 4** trên tranh",
            "script": "Colour the frog **in front of the TV** **red**.",
            "answer": "red",
            "hintVi": "Chú ếch trước tivi tô màu đỏ (red)."
          },
          {
            "id": "A4T3_L4_5",
            "type": "svg_colour",
            "audioSegment": {
              "start": 172.24,
              "end": 202
            },
            "prompt": "Câu 5: Tô màu chú ếch **số 5** trên tranh",
            "script": "Colour the frog **on the rug** **grey**.",
            "answer": "grey",
            "hintVi": "Chú ếch trên tấm thảm tô màu xám (grey)."
          }
        ]
      }
    ]
  },
  "readingWriting": {
    "parts": [
      {
        "part": 1,
        "title": "Part 1: Look and read. Put a tick (✓) or a cross (✗)",
        "instruction": "Nhìn tranh và đọc câu. Chọn Đúng (✓) hoặc Sai (✗).",
        "questions": [
          {
            "id": "A4T3_RW1_1",
            "type": "tickcross",
            "image": "images/scenes/auth4_t3_RW_p1_1.png",
            "prompt": "1. This is a skirt.",
            "answer": "tick"
          },
          {
            "id": "A4T3_RW1_2",
            "type": "tickcross",
            "image": "images/scenes/auth4_t3_RW_p1_2.png",
            "prompt": "2. This is a coconut.",
            "answer": "cross"
          },
          {
            "id": "A4T3_RW1_3",
            "type": "tickcross",
            "image": "images/scenes/auth4_t3_RW_p1_3.png",
            "prompt": "3. These are bees.",
            "answer": "tick"
          },
          {
            "id": "A4T3_RW1_4",
            "type": "tickcross",
            "image": "images/scenes/auth4_t3_RW_p1_4.png",
            "prompt": "4. These are shells.",
            "answer": "tick"
          },
          {
            "id": "A4T3_RW1_5",
            "type": "tickcross",
            "image": "images/scenes/auth4_t3_RW_p1_5.png",
            "prompt": "5. This is a board.",
            "answer": "cross"
          }
        ]
      },
      {
        "part": 2,
        "title": "Part 2: Look and read. Write YES or NO",
        "instruction": "Bước 1: Đọc hiểu nghĩa tiếng Việt từng câu (ẩn tranh). Đạt ≥80% sẽ mở khóa Bước 2 để nhìn tranh chọn YES / NO!",
        "sceneImage": "images/scenes/auth4_t3_RW_p2.png",
        "step1Title": "Bước 1 / 2: Hiểu nghĩa câu nhận định (chưa mở tranh)",
        "step2ButtonText": "Tiếp tục -> Mở khóa Bước 2: Nhìn tranh chọn YES/NO",
        "step1Prep": [
          {
            "id": "A4T3_RW2_P1",
            "promptEn": "The family is cleaning the kitchen.",
            "audioEn": "The family is cleaning the kitchen.",
            "optionsVi": [
              "Gia đình đang dọn dẹp nhà bếp.",
              "Gia đình đang ăn tối.",
              "Gia đình đang xem tivi."
            ],
            "answerVi": "Gia đình đang dọn dẹp nhà bếp."
          },
          {
            "id": "A4T3_RW2_P2",
            "promptEn": "The dog is under the table.",
            "audioEn": "The dog is under the table.",
            "optionsVi": [
              "Con chó đang ở dưới gầm bàn.",
              "Con chó đang ở trên ghế.",
              "Con chó đang chạy ngoài sân."
            ],
            "answerVi": "Con chó đang ở dưới gầm bàn."
          },
          {
            "id": "A4T3_RW2_P3",
            "promptEn": "Dad is taking a photo.",
            "audioEn": "Dad is taking a photo.",
            "optionsVi": [
              "Bố đang chụp ảnh.",
              "Bố đang uống trà.",
              "Bố đang đọc báo."
            ],
            "answerVi": "Bố đang chụp ảnh."
          },
          {
            "id": "A4T3_RW2_P4",
            "promptEn": "There is some food on the table.",
            "audioEn": "There is some food on the table.",
            "optionsVi": [
              "Có một ít đồ ăn ở trên bàn.",
              "Không có gì trên bàn.",
              "Có sách vở trên bàn."
            ],
            "answerVi": "Có một ít đồ ăn ở trên bàn."
          },
          {
            "id": "A4T3_RW2_P5",
            "promptEn": "The door is open.",
            "audioEn": "The door is open.",
            "optionsVi": [
              "Cánh cửa đang mở.",
              "Cánh cửa đang đóng.",
              "Cửa sổ đang mở."
            ],
            "answerVi": "Cánh cửa đang mở."
          }
        ],
        "questions": [
          {
            "id": "A4T3_RW2_1",
            "type": "yesno",
            "prompt": "1. The family is cleaning the kitchen.",
            "answer": "no"
          },
          {
            "id": "A4T3_RW2_2",
            "type": "yesno",
            "prompt": "2. The dog is under the table.",
            "answer": "yes"
          },
          {
            "id": "A4T3_RW2_3",
            "type": "yesno",
            "prompt": "3. Dad is taking a photo.",
            "answer": "no"
          },
          {
            "id": "A4T3_RW2_4",
            "type": "yesno",
            "prompt": "4. There is some food on the table.",
            "answer": "yes"
          },
          {
            "id": "A4T3_RW2_5",
            "type": "yesno",
            "prompt": "5. The door is open.",
            "answer": "yes"
          }
        ]
      },
      {
        "part": 3,
        "title": "Part 3: Look at the pictures. Look at the letters. Write the words",
        "instruction": "Nhìn hình và các chữ cái gợi ý, viết lại từ tiếng Anh đúng chính tả.",
        "questions": [
          {
            "id": "A4T3_RW3_1",
            "type": "input",
            "image": "images/scenes/auth4_t3_RW_p3_1.png",
            "prompt": "1. (o, d, l, l)",
            "answer": "doll"
          },
          {
            "id": "A4T3_RW3_2",
            "type": "input",
            "image": "images/scenes/auth4_t3_RW_p3_2.png",
            "prompt": "2. (r, t, a, n, i)",
            "answer": "train"
          },
          {
            "id": "A4T3_RW3_3",
            "type": "input",
            "image": "images/scenes/auth4_t3_RW_p3_3.png",
            "prompt": "3. (e, a, n, p, l)",
            "answer": "plane"
          },
          {
            "id": "A4T3_RW3_4",
            "type": "input",
            "image": "images/scenes/auth4_t3_RW_p3_4.png",
            "prompt": "4. (o, t, o, b, r)",
            "answer": "robot"
          },
          {
            "id": "A4T3_RW3_5",
            "type": "input",
            "image": "images/scenes/auth4_t3_RW_p3_5.png",
            "prompt": "5. (o, t, l, i, p, e, h, r, c, e)",
            "answer": "helicopter"
          }
        ]
      },
      {
        "part": 4,
        "title": "Part 4: Read this. Choose a word from the box",
        "instruction": "Bước 1: Hiểu từ trong kho và nghĩa các câu trong bài. Đạt ≥80% sẽ mở khóa Bước 2 để gõ từ vào đoạn văn!",
        "step1Title": "Bước 1 / 2: Hiểu từ trong kho (1A) & câu ngữ cảnh (1B)",
        "step2ButtonText": "Tiếp tục -> Mở khóa Bước 2: Đọc đoạn văn và gõ từ",
        "step1Prep": [
          {
            "id": "A4T3_RW4_A1",
            "section": "1A",
            "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
            "promptEn": "garden",
            "audioEn": "garden",
            "optionsVi": [
              "khu vườn",
              "nhà bếp",
              "phòng khách"
            ],
            "answerVi": "khu vườn"
          },
          {
            "id": "A4T3_RW4_A2",
            "section": "1A",
            "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
            "promptEn": "feet",
            "audioEn": "feet",
            "optionsVi": [
              "bàn chân",
              "đôi mắt",
              "đôi tai"
            ],
            "answerVi": "bàn chân"
          },
          {
            "id": "A4T3_RW4_A3",
            "section": "1A",
            "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
            "promptEn": "water",
            "audioEn": "water",
            "optionsVi": [
              "nước uống",
              "sữa tươi",
              "nước cam"
            ],
            "answerVi": "nước uống"
          },
          {
            "id": "A4T3_RW4_A4",
            "section": "1A",
            "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
            "promptEn": "apples",
            "audioEn": "apples",
            "optionsVi": [
              "những quả táo",
              "những quả chuối",
              "cà rốt"
            ],
            "answerVi": "những quả táo"
          },
          {
            "id": "A4T3_RW4_A5",
            "section": "1A",
            "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
            "promptEn": "night",
            "audioEn": "night",
            "optionsVi": [
              "ban đêm",
              "buổi sáng",
              "buổi trưa"
            ],
            "answerVi": "ban đêm"
          },
          {
            "id": "A4T3_RW4_B1",
            "section": "1B",
            "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
            "promptEn": "Kiwi lives in Ben's (1) ___.",
            "audioEn": "Kiwi lives in Ben's.",
            "optionsVi": [
              "Kiwi sống trong khu vườn nhà Ben.",
              "Kiwi sống trong phòng tắm.",
              "Kiwi sống trên cây."
            ],
            "answerVi": "Kiwi sống trong khu vườn nhà Ben."
          },
          {
            "id": "A4T3_RW4_B2",
            "section": "1B",
            "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
            "promptEn": "Kiwi has a brown body and very small (2) ___.",
            "audioEn": "Kiwi has a brown body and very small.",
            "optionsVi": [
              "Kiwi có thân màu nâu và đôi chân rất nhỏ.",
              "Kiwi có cái mũi rất to.",
              "Kiwi có đôi cánh lớn."
            ],
            "answerVi": "Kiwi có thân màu nâu và đôi chân rất nhỏ."
          },
          {
            "id": "A4T3_RW4_B3",
            "section": "1B",
            "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
            "promptEn": "Kiwi likes drinking (3) ___ and eating fruit.",
            "audioEn": "Kiwi likes drinking and eating fruit.",
            "optionsVi": [
              "Kiwi thích uống nước và ăn trái cây.",
              "Kiwi thích uống trà.",
              "Kiwi thích chơi bóng đá."
            ],
            "answerVi": "Kiwi thích uống nước và ăn trái cây."
          },
          {
            "id": "A4T3_RW4_B4",
            "section": "1B",
            "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
            "promptEn": "Its favourite fruit is (4) ___.",
            "audioEn": "Its favourite fruit is.",
            "optionsVi": [
              "Trái cây yêu thích của nó là táo.",
              "Trái cây yêu thích là cà rốt.",
              "Trái cây yêu thích là bánh mì."
            ],
            "answerVi": "Trái cây yêu thích của nó là táo."
          },
          {
            "id": "A4T3_RW4_B5",
            "section": "1B",
            "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
            "promptEn": "Kiwi sleeps in the day and plays at (5) ___.",
            "audioEn": "Kiwi sleeps in the day and plays at.",
            "optionsVi": [
              "Kiwi ngủ vào ban ngày và chơi vào ban đêm.",
              "Kiwi ngủ cả ngày lẫn đêm.",
              "Kiwi đi học vào ban đêm."
            ],
            "answerVi": "Kiwi ngủ vào ban ngày và chơi vào ban đêm."
          }
        ],
        "wordBank": [
          {
            "word": "cat",
            "image": "images/vocab/wb_auth4_t3_cat.png",
            "isExample": true
          },
          {
            "word": "pencils",
            "image": "images/vocab/wb_auth4_t3_pencils.png"
          },
          {
            "word": "feet",
            "image": "images/vocab/wb_auth4_t3_feet.png"
          },
          {
            "word": "apples",
            "image": "images/vocab/wb_auth4_t3_apples.png"
          },
          {
            "word": "night",
            "image": "images/vocab/wb_auth4_t3_night.png"
          },
          {
            "word": "football",
            "image": "images/vocab/wb_auth4_t3_football.png"
          },
          {
            "word": "water",
            "image": "images/vocab/wb_auth4_t3_water.png"
          },
          {
            "word": "garden",
            "image": "images/vocab/wb_auth4_t3_garden.png"
          }
        ],
        "passage": "Ben has two pets, a **(Ví dụ: cat)** and a mouse. The mouse's name is Kiwi. Kiwi lives in Ben's **(1) ___**. Kiwi has a brown body and very small **(2) ___**. Its tail and nose are pink. Kiwi likes drinking **(3) ___** and eating fruit. Its favourite fruit is **(4) ___**. Kiwi sleeps in the day and plays at **(5) ___**.",
        "questions": [
          {
            "id": "A4T3_RW4_1",
            "type": "input",
            "isWordBankInput": true,
            "prompt": "Chỗ trống (1)",
            "answer": "garden"
          },
          {
            "id": "A4T3_RW4_2",
            "type": "input",
            "isWordBankInput": true,
            "prompt": "Chỗ trống (2)",
            "answer": "feet"
          },
          {
            "id": "A4T3_RW4_3",
            "type": "input",
            "isWordBankInput": true,
            "prompt": "Chỗ trống (3)",
            "answer": "water"
          },
          {
            "id": "A4T3_RW4_4",
            "type": "input",
            "isWordBankInput": true,
            "prompt": "Chỗ trống (4)",
            "answer": "apples"
          },
          {
            "id": "A4T3_RW4_5",
            "type": "input",
            "isWordBankInput": true,
            "prompt": "Chỗ trống (5)",
            "answer": "night"
          }
        ]
      },
      {
        "part": 5,
        "title": "Part 5: Look at the pictures and read the questions. Write one-word answers",
        "instruction": "Bước 1: Hiểu nghĩa các câu hỏi. Đạt ≥80% sẽ mở khóa Bước 2 để xem 3 tranh câu chuyện và trả lời 1 từ!",
        "storyImages": [
          "images/scenes/auth4_t3_RW_p5_1.png",
          "images/scenes/auth4_t3_RW_p5_2.png",
          "images/scenes/auth4_t3_RW_p5_3.png"
        ],
        "step1Title": "Bước 1 / 2: Hiểu nghĩa câu hỏi trước khi xem tranh",
        "step1Prep": [
          {
            "id": "A4T3_RW5_P1",
            "promptEn": "Where is one of the ice creams?",
            "audioEn": "Where is one of the ice creams?",
            "optionsVi": [
              "Một trong những cây kem đang ở đâu?",
              "Ai đang ăn kem?",
              "Cây kem màu gì?"
            ],
            "answerVi": "Một trong những cây kem đang ở đâu?"
          },
          {
            "id": "A4T3_RW5_P2",
            "promptEn": "How many monkeys are there?",
            "audioEn": "How many monkeys are there?",
            "optionsVi": [
              "Có bao nhiêu con khỉ?",
              "Con khỉ đang ở đâu?",
              "Con khỉ màu gì?"
            ],
            "answerVi": "Có bao nhiêu con khỉ?"
          },
          {
            "id": "A4T3_RW5_P3",
            "promptEn": "Who is pointing at the black monkey?",
            "audioEn": "Who is pointing at the black monkey?",
            "optionsVi": [
              "Ai đang chỉ vào con khỉ đen?",
              "Ai đang ngồi trên ghế?",
              "Ai đang chụp ảnh?"
            ],
            "answerVi": "Ai đang chỉ vào con khỉ đen?"
          },
          {
            "id": "A4T3_RW5_P4",
            "promptEn": "What is the girl giving to her brother?",
            "audioEn": "What is the girl giving to her brother?",
            "optionsVi": [
              "Bạn gái đang đưa cho em trai cái gì?",
              "Bạn gái đang ăn gì?",
              "Em trai đang làm gì?"
            ],
            "answerVi": "Bạn gái đang đưa cho em trai cái gì?"
          },
          {
            "id": "A4T3_RW5_P5",
            "promptEn": "What is the black monkey doing?",
            "audioEn": "What is the black monkey doing?",
            "optionsVi": [
              "Con khỉ đen đang làm gì?",
              "Con khỉ nâu đang ở đâu?",
              "Con khỉ đang ngủ phải không?"
            ],
            "answerVi": "Con khỉ đen đang làm gì?"
          }
        ],
        "questions": [
          {
            "id": "A4T3_RW5_1",
            "type": "input",
            "prompt": "1. Where is one of the ice creams? (Picture 1) → on the _____",
            "answer": "seat",
            "altAnswers": [
              "bench"
            ]
          },
          {
            "id": "A4T3_RW5_2",
            "type": "input",
            "prompt": "2. How many monkeys are there? (Picture 2) → _____",
            "answer": "2",
            "altAnswers": [
              "two"
            ]
          },
          {
            "id": "A4T3_RW5_3",
            "type": "input",
            "prompt": "3. Who is pointing at the black monkey? (Picture 2) → the _____",
            "answer": "girl",
            "altAnswers": []
          },
          {
            "id": "A4T3_RW5_4",
            "type": "input",
            "prompt": "4. What is the girl giving to her brother? (Picture 3) → an _____",
            "answer": "ice cream",
            "altAnswers": [
              "banana"
            ]
          },
          {
            "id": "A4T3_RW5_5",
            "type": "input",
            "prompt": "5. What is the black monkey doing? (Picture 3) → _____",
            "answer": "eating",
            "altAnswers": [
              "smiling"
            ]
          }
        ]
      }
    ]
  },
  "speaking": {
    "interactive": {
      "sceneImage": "images/scenes/auth4_t3_S_scene.png",
      "hotspots": {
        "sun": {
          "x": 37,
          "y": 13,
          "r": 8,
          "label": "the sun"
        },
        "cloud": {
          "x": 53,
          "y": 18,
          "r": 9,
          "label": "the cloud"
        },
        "ice_cream": {
          "x": 35,
          "y": 36,
          "r": 10,
          "label": "the ice cream"
        },
        "trees": {
          "x": 12,
          "y": 30,
          "r": 13,
          "label": "the trees"
        },
        "balloons": {
          "x": 27,
          "y": 46,
          "r": 10,
          "label": "the balloons"
        },
        "woman": {
          "x": 52,
          "y": 61,
          "r": 11,
          "label": "the woman"
        },
        "elephant": {
          "x": 22,
          "y": 65,
          "r": 13,
          "label": "the elephant"
        },
        "man": {
          "x": 39,
          "y": 59,
          "r": 10,
          "label": "the man"
        },
        "bag": {
          "x": 43,
          "y": 68,
          "r": 8,
          "label": "the bag"
        },
        "boy": {
          "x": 65,
          "y": 68,
          "r": 10,
          "label": "the boy"
        }
      },
      "pointHotspotKeys": [
        "ice_cream",
        "trees"
      ],
      "dropZones": {
        "between_man_bag": {
          "x": 41,
          "y": 64,
          "r": 12,
          "label": "giữa người đàn ông và cái túi"
        },
        "behind_boy": {
          "x": 72,
          "y": 68,
          "r": 12,
          "label": "phía sau cậu bé"
        }
      },
      "part1Cards": [
        {
          "id": "robot",
          "label": "robot",
          "image": "images/scenes/obj_auth4_t3_robot.png"
        },
        {
          "id": "bee",
          "label": "bee",
          "image": "images/scenes/obj_auth4_t3_bee.png"
        },
        {
          "id": "baseball_cap",
          "label": "baseball cap",
          "image": "images/scenes/obj_auth4_t3_baseball_cap.png"
        },
        {
          "id": "rug",
          "label": "rug",
          "image": "images/scenes/obj_auth4_t3_rug.png"
        },
        {
          "id": "polar_bear",
          "label": "polar bear",
          "image": "images/scenes/obj_auth4_t3_polar_bear.png"
        },
        {
          "id": "milk",
          "label": "milk",
          "image": "images/scenes/obj_auth4_t3_milk.png"
        },
        {
          "id": "crayons",
          "label": "crayons",
          "image": "images/scenes/obj_auth4_t3_crayons.png"
        },
        {
          "id": "board_game",
          "label": "board game",
          "image": "images/scenes/obj_auth4_t3_board_game.png"
        }
      ],
      "steps": [
        {
          "id": "SP_INTRO",
          "partLabel": "Mở đầu (Greeting)",
          "mode": "speak",
          "examinerEn": "Hello. My name's Jane. What's your name?",
          "questionVi": "Xin chào. Tên của cô là Jane. Tên của con là gì?",
          "backupEn": "Is your name Chi?",
          "evalType": "open",
          "topic": "name",
          "sampleAnswer": "My name's Chi."
        },
        {
          "id": "SP_P1_INTRO",
          "partLabel": "Part 1: Làm quen tranh",
          "mode": "scene_intro",
          "highlightKey": "sun",
          "examinerEn": "Look at this. This is a zoo. The children are looking at the animals. Here's the sun.",
          "hintVi": "Nhìn tranh sở thú: Đây là ông mặt trời."
        },
        {
          "id": "SP_P1_ICECREAM",
          "partLabel": "Part 1: Chạm đồ vật 1/2",
          "mode": "point_scene",
          "targetKey": "ice_cream",
          "examinerEn": "Where's the ice cream?",
          "questionVi": "Quầy kem ở đâu?",
          "backupEn": "Is this the ice cream?",
          "hintVi": "Con hãy bấm chạm vào quầy kem trên tranh nhé!"
        },
        {
          "id": "SP_P1_TREES",
          "partLabel": "Part 1: Chạm đồ vật 2/2",
          "mode": "point_scene",
          "targetKey": "trees",
          "examinerEn": "Where are the trees?",
          "questionVi": "Những cái cây ở đâu?",
          "backupEn": "Are these the trees?",
          "hintVi": "Con hãy bấm chạm vào những cái cây trên tranh nhé!"
        },
        {
          "id": "SP_P1_ROBOT",
          "partLabel": "Part 1: Thẻ đồ vật 1/2 – Robot",
          "mode": "pick_and_place",
          "cardId": "robot",
          "dropZoneKey": "between_man_bag",
          "pickExaminerEn": "Now look at these. Which is the robot?",
          "pickHintVi": "Tìm và chạm đúng thẻ người máy (robot) trong 8 thẻ.",
          "placeExaminerEn": "Now you put the robot between the man and the bag.",
          "placeBackupEn": "Where's the man and the bag? Between the man and the bag.",
          "placeHintVi": "Kéo thả thẻ người máy đặt giữa người đàn ông và cái túi."
        },
        {
          "id": "SP_P1_CAP",
          "partLabel": "Part 1: Thẻ đồ vật 2/2 – Baseball Cap",
          "mode": "pick_and_place",
          "cardId": "baseball_cap",
          "dropZoneKey": "behind_boy",
          "pickExaminerEn": "Which is the baseball cap?",
          "pickHintVi": "Tìm và chạm đúng thẻ mũ lưỡi trai (baseball cap) trong 8 thẻ.",
          "placeExaminerEn": "Put the baseball cap behind the boy.",
          "placeBackupEn": "Where's the boy? Behind the boy.",
          "placeHintVi": "Kéo thả thẻ mũ lưỡi trai đặt phía sau cậu bé."
        },
        {
          "id": "SP_P2_BAL_1",
          "partLabel": "Part 2: Chi tiết tranh (Balloons – Câu 1/3)",
          "mode": "scene_speak",
          "highlightKey": "balloons",
          "examinerEn": "Now, what's this?",
          "questionVi": "Đây là cái gì?",
          "backupEn": "Is it a balloon?",
          "evalType": "fixed",
          "keywords": [
            "balloon",
            "balloons"
          ],
          "sampleAnswer": "It's a balloon."
        },
        {
          "id": "SP_P2_BAL_2",
          "partLabel": "Part 2: Chi tiết tranh (Balloons – Câu 2/3)",
          "mode": "scene_speak",
          "highlightKey": "balloons",
          "examinerEn": "What colour is it?",
          "questionVi": "Nó màu gì?",
          "backupEn": "Is it blue? Green?",
          "evalType": "fixed",
          "keywords": [
            "green"
          ],
          "sampleAnswer": "It's green."
        },
        {
          "id": "SP_P2_BAL_3",
          "partLabel": "Part 2: Chi tiết tranh (Balloons – Câu 3/3)",
          "mode": "scene_speak",
          "highlightKey": "balloons",
          "examinerEn": "How many balloons are there?",
          "questionVi": "Có bao nhiêu quả bóng bay?",
          "backupEn": "Are there four? Three?",
          "evalType": "fixed",
          "keywords": [
            "three",
            "3"
          ],
          "sampleAnswer": "There are three balloons."
        },
        {
          "id": "SP_P2_WOMAN",
          "partLabel": "Part 2: Chi tiết tranh (Woman)",
          "mode": "scene_speak",
          "highlightKey": "woman",
          "examinerEn": "What's the woman doing?",
          "questionVi": "Người phụ nữ đang làm gì?",
          "backupEn": "Is she taking a photo?",
          "evalType": "fixed",
          "keywords": [
            "photo",
            "taking",
            "camera",
            "standing"
          ],
          "sampleAnswer": "She's taking a photo."
        },
        {
          "id": "SP_P2_ELEPHANT",
          "partLabel": "Part 2: Chi tiết tranh (Elephant)",
          "mode": "scene_speak",
          "highlightKey": "elephant",
          "examinerEn": "Tell me about the elephant.",
          "questionVi": "Hãy kể cho cô về con voi.",
          "backupEn": "What colour is the elephant? What's it doing?",
          "evalType": "fixed",
          "keywords": [
            "grey",
            "gray",
            "big",
            "drinking",
            "water",
            "elephant"
          ],
          "sampleAnswer": "It's grey. It's drinking water."
        },
        {
          "id": "SP_P3_BEAR_1",
          "partLabel": "Part 3.1: Object Card – Polar Bear (1/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t3_polar_bear.png",
          "examinerEn": "What's this?",
          "questionVi": "Đây là con gì?",
          "backupEn": "Is it a polar bear?",
          "evalType": "fixed",
          "keywords": [
            "polar bear",
            "bear"
          ],
          "sampleAnswer": "It's a polar bear."
        },
        {
          "id": "SP_P3_BEAR_2",
          "partLabel": "Part 3.1: Object Card – Polar Bear (2/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t3_polar_bear.png",
          "examinerEn": "Do you like polar bears?",
          "questionVi": "Con có thích gấu Bắc Cực không?",
          "backupEn": "Yes or no?",
          "evalType": "open",
          "topic": "yesno",
          "sampleAnswer": "Yes, I do."
        },
        {
          "id": "SP_P3_BEAR_3",
          "partLabel": "Part 3.1: Object Card – Polar Bear (3/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t3_polar_bear.png",
          "examinerEn": "What's your favourite animal?",
          "questionVi": "Con vật yêu thích của con là gì?",
          "backupEn": "Do you like giraffes?",
          "evalType": "open",
          "topic": "animal",
          "sampleAnswer": "My favourite animal is a giraffe."
        },
        {
          "id": "SP_P3_MILK_1",
          "partLabel": "Part 3.2: Object Card – Milk (1/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t3_milk.png",
          "examinerEn": "What's this?",
          "questionVi": "Đây là đồ uống gì?",
          "backupEn": "Is it milk?",
          "evalType": "fixed",
          "keywords": [
            "milk"
          ],
          "sampleAnswer": "It's milk."
        },
        {
          "id": "SP_P3_MILK_2",
          "partLabel": "Part 3.2: Object Card – Milk (2/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t3_milk.png",
          "examinerEn": "Do you drink milk?",
          "questionVi": "Con có uống sữa không?",
          "backupEn": "Yes or no?",
          "evalType": "open",
          "topic": "yesno",
          "sampleAnswer": "Yes, I do."
        },
        {
          "id": "SP_P3_MILK_3",
          "partLabel": "Part 3.2: Object Card – Milk (3/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t3_milk.png",
          "examinerEn": "What do you drink for breakfast?",
          "questionVi": "Bữa sáng con uống gì?",
          "backupEn": "Do you drink orange juice for breakfast?",
          "evalType": "open",
          "topic": "drink",
          "sampleAnswer": "I drink orange juice."
        },
        {
          "id": "SP_P3_CRAYONS_1",
          "partLabel": "Part 3.3: Object Card – Crayons (1/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t3_crayons.png",
          "examinerEn": "What are these?",
          "questionVi": "Đây là những cái gì?",
          "backupEn": "Are they crayons?",
          "evalType": "fixed",
          "keywords": [
            "crayon",
            "crayons"
          ],
          "sampleAnswer": "They're crayons."
        },
        {
          "id": "SP_P3_CRAYONS_2",
          "partLabel": "Part 3.3: Object Card – Crayons (2/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t3_crayons.png",
          "examinerEn": "Are there crayons in your classroom?",
          "questionVi": "Lớp học của con có bút màu không?",
          "backupEn": "Yes or no?",
          "evalType": "open",
          "topic": "yesno",
          "sampleAnswer": "Yes, there are."
        },
        {
          "id": "SP_P3_CRAYONS_3",
          "partLabel": "Part 3.3: Object Card – Crayons (3/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t3_crayons.png",
          "examinerEn": "What do you do with crayons?",
          "questionVi": "Con làm gì với bút màu?",
          "backupEn": "Do you draw pictures with crayons?",
          "evalType": "open",
          "topic": "hobby",
          "sampleAnswer": "I draw pictures."
        },
        {
          "id": "SP_P3_BOARD_1",
          "partLabel": "Part 3.4: Object Card – Board Game (1/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t3_board_game.png",
          "examinerEn": "What's this?",
          "questionVi": "Đây là trò chơi gì?",
          "backupEn": "Is it a board game?",
          "evalType": "fixed",
          "keywords": [
            "board game",
            "game"
          ],
          "sampleAnswer": "It's a board game."
        },
        {
          "id": "SP_P3_BOARD_2",
          "partLabel": "Part 3.4: Object Card – Board Game (2/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t3_board_game.png",
          "examinerEn": "Do you play board games?",
          "questionVi": "Con có chơi cờ bàn không?",
          "backupEn": "Yes or no?",
          "evalType": "open",
          "topic": "yesno",
          "sampleAnswer": "Yes, I do."
        },
        {
          "id": "SP_P3_BOARD_3",
          "partLabel": "Part 3.4: Object Card – Board Game (3/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_auth4_t3_board_game.png",
          "examinerEn": "What sports do you play?",
          "questionVi": "Con chơi môn thể thao nào?",
          "backupEn": "Do you play football?",
          "evalType": "open",
          "topic": "sport",
          "sampleAnswer": "I play football."
        },
        {
          "id": "SP_P4_1",
          "partLabel": "Part 4: Câu hỏi cá nhân (1/3)",
          "mode": "speak",
          "examinerEn": "Now, where's your house?",
          "questionVi": "Nhà con ở đâu?",
          "backupEn": "Is your house in Hanoi?",
          "evalType": "open",
          "topic": "place",
          "sampleAnswer": "My house is in Hanoi."
        },
        {
          "id": "SP_P4_2",
          "partLabel": "Part 4: Câu hỏi cá nhân (2/3)",
          "mode": "speak",
          "examinerEn": "What's your favourite room?",
          "questionVi": "Phòng yêu thích của con là phòng nào?",
          "backupEn": "Do you like your bedroom?",
          "evalType": "open",
          "topic": "room",
          "sampleAnswer": "My favourite room is my bedroom."
        },
        {
          "id": "SP_P4_3",
          "partLabel": "Part 4: Câu hỏi cá nhân (3/3)",
          "mode": "speak",
          "examinerEn": "What do you do in the evenings?",
          "questionVi": "Buổi tối con thường làm gì?",
          "backupEn": "Do you watch TV in the evenings?",
          "evalType": "open",
          "topic": "hobby",
          "sampleAnswer": "I watch TV."
        },
        {
          "id": "SP_END",
          "partLabel": "Hoàn thành bài thi Nói",
          "mode": "finish",
          "examinerEn": "OK. Thank you. Goodbye!",
          "hintVi": "Tuyệt vời! Con đã hoàn thành trọn vẹn bài thi Speaking Test 3!"
        }
      ]
    },
    "parts": [
      {
        "part": 1,
        "title": "Part 1: Zoo Scene & Object Cards",
        "questions": [
          {
            "id": "A4T3_S1",
            "prompt": "Where's the ice cream/trees? Put the robot between man & bag, cap behind boy.",
            "sampleAnswer": "Here it is."
          }
        ]
      },
      {
        "part": 2,
        "title": "Part 2: Questions about Zoo Scene",
        "questions": [
          {
            "id": "A4T3_S2",
            "prompt": "What's this? (green balloons) / What's the woman doing? / Tell me about the elephant.",
            "sampleAnswer": "There are three green balloons. She's taking a photo. It's grey and drinking water."
          }
        ]
      },
      {
        "part": 3,
        "title": "Part 3: Object Cards",
        "questions": [
          {
            "id": "A4T3_S3",
            "prompt": "Polar bear / Milk / Crayons / Board game",
            "sampleAnswer": "It's a polar bear. I draw pictures with crayons."
          }
        ]
      },
      {
        "part": 4,
        "title": "Part 4: Personal Questions",
        "questions": [
          {
            "id": "A4T3_S4",
            "prompt": "Where's your house? / Favourite room? / Evenings?",
            "sampleAnswer": "Hanoi. Bedroom. Watch TV."
          }
        ]
      }
    ]
  }
};
