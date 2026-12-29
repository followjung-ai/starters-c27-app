/**
 * MOCK TEST 01 – COLLINS PRE A1 STARTERS TEST 1 (GOLD STANDARD 100% ẢNH 2D + MP3 GỐC)
 */
window.DEFAULT_MOCK_TESTS = [
{
  "id": "MOCK_01",
  "series": "Mock Tests & Final Test (Collins + PLUS)",
  "seriesKey": "mock",
  "name": "Mock Test 01 – Collins Pre A1 Starters (Test 1)",
  "subtitle": "Birthday Party • Lucy's Cats • Living Room Robots • Lizards • Bedroom Speaking",
  "badge": "⭐ Chuẩn MP3 gốc",
  "listening": {
    "parts": [
      {
        "part": 1,
        "title": "Part 1: Listen and draw lines (Birthday Party)",
        "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để nối tên 5 bạn nhỏ!",
        "audioUrl": "audio/mock01_L_p1.mp3",
        "sceneKey": "mock01_L_p1",
        "idPrefix": "M01_L1",
        "fallbackSpeech": "1. Alice is holding the cake. 2. Nick is the boy with orange juice. 3. Matt is on his phone. 4. Hugo is sleeping. 5. Mark has a yellow T-shirt and a blue hat.",
        "step1Clips": [
          {
            "id": "M01_L1_C1",
            "start": 103.63,
            "end": 126.58,
            "scriptEn": "Can you see my mum? Is she **holding the cake**? Yes. What's her name? Her name's **Alice**.",
            "optionsVi": [
              "Alice là mẹ đang bưng bánh sinh nhật",
              "Alice đang chụp ảnh",
              "Alice đang uống nước cam"
            ],
            "answerVi": "Alice là mẹ đang bưng bánh sinh nhật"
          },
          {
            "id": "M01_L1_C2",
            "start": 125.78,
            "end": 145.07,
            "scriptEn": "Who's that boy with the **yellow hat**? The boy with the **orange juice**? Yes, that's my friend **Nick**.",
            "optionsVi": [
              "Nick là cậu bé uống nước cam",
              "Nick đang cầm điện thoại",
              "Nick đang ngủ"
            ],
            "answerVi": "Nick là cậu bé uống nước cam"
          },
          {
            "id": "M01_L1_C3",
            "start": 144.27,
            "end": 167.87,
            "scriptEn": "And what's that boy's name? The boy **on his phone**? That's **Matt**, he's my brother.",
            "optionsVi": [
              "Matt là cậu bé đang cầm điện thoại",
              "Matt đang bưng bánh",
              "Matt đang uống nước cam"
            ],
            "answerVi": "Matt là cậu bé đang cầm điện thoại"
          },
          {
            "id": "M01_L1_C4",
            "start": 167.07,
            "end": 185.09,
            "scriptEn": "One person is **sleeping**. Yes, that's my dad. What's his name? His name is **Hugo**.",
            "optionsVi": [
              "Hugo là người đang ngủ/ngồi ở bàn",
              "Hugo đang cầm máy ảnh",
              "Hugo đang cầm điện thoại"
            ],
            "answerVi": "Hugo là người đang ngủ/ngồi ở bàn"
          },
          {
            "id": "M01_L1_C5",
            "start": 184.29,
            "end": 206.72,
            "scriptEn": "And there's my friend **Mark**, he's got a **yellow T-shirt** and a **blue hat**.",
            "optionsVi": [
              "Mark đội mũ tiệc màu xanh dương đang ăn",
              "Mark đang bưng bánh",
              "Mark đang chụp ảnh"
            ],
            "answerVi": "Mark đội mũ tiệc màu xanh dương đang ăn"
          }
        ],
        "questions": [
          {
            "id": "M01_L1_1",
            "type": "svg_match",
            "audioSegment": {
              "start": 103.63,
              "end": 126.58
            },
            "prompt": "Câu 1: Nối tên cho điểm **số 1** trên tranh",
            "script": "**Alice** is holding the cake.",
            "answer": "Alice"
          },
          {
            "id": "M01_L1_2",
            "type": "svg_match",
            "audioSegment": {
              "start": 125.78,
              "end": 145.07
            },
            "prompt": "Câu 2: Nối tên cho điểm **số 2** trên tranh",
            "script": "**Nick** is drinking orange juice.",
            "answer": "Nick"
          },
          {
            "id": "M01_L1_3",
            "type": "svg_match",
            "audioSegment": {
              "start": 144.27,
              "end": 167.87
            },
            "prompt": "Câu 3: Nối tên cho điểm **số 3** trên tranh",
            "script": "**Matt** is on his phone.",
            "answer": "Matt"
          },
          {
            "id": "M01_L1_4",
            "type": "svg_match",
            "audioSegment": {
              "start": 167.07,
              "end": 185.09
            },
            "prompt": "Câu 4: Nối tên cho điểm **số 4** trên tranh",
            "script": "**Hugo** is at the party.",
            "answer": "Hugo"
          },
          {
            "id": "M01_L1_5",
            "type": "svg_match",
            "audioSegment": {
              "start": 184.29,
              "end": 206.72
            },
            "prompt": "Câu 5: Nối tên cho điểm **số 5** trên tranh",
            "script": "**Mark** is wearing a blue party hat.",
            "answer": "Mark"
          }
        ]
      },
      {
        "part": 2,
        "title": "Part 2: Listen and write a name or a number",
        "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để điền Tên hoặc Số!",
        "audioUrl": "audio/mock01_L_p2.mp3",
        "fallbackSpeech": "1. 1 sister. 2. Pat (P-A-T). 3. 12 years old. 4. Sam (S-A-M). 5. 3 cats.",
        "step1Clips": [
          {
            "id": "M01_L2_C1",
            "start": 51.16,
            "end": 87.06,
            "scriptEn": "Has he got any brothers and sisters? Yes, he's got **one** baby sister.",
            "optionsVi": [
              "Tom có 1 em gái",
              "Tom có 2 em gái",
              "Tom có 3 em gái"
            ],
            "answerVi": "Tom có 1 em gái"
          },
          {
            "id": "M01_L2_C2",
            "start": 86.26,
            "end": 113.08,
            "isNameSpelling": true,
            "spellWord": "Pat",
            "scriptEn": "What's her name? Her name's **Pat**. **P-A-T**.",
            "optionsVi": [
              "Tên bạn ấy là Pat (P-A-T)",
              "Tên bạn ấy là Sam",
              "Tên bạn ấy là Tom"
            ],
            "answerVi": "Tên bạn ấy là Pat (P-A-T)"
          },
          {
            "id": "M01_L2_C3",
            "start": 112.28,
            "end": 144.17,
            "scriptEn": "How old is he? He's **12**.",
            "optionsVi": [
              "Con mèo 12 tuổi",
              "Con mèo 10 tuổi",
              "Con mèo 2 tuổi"
            ],
            "answerVi": "Con mèo 12 tuổi"
          },
          {
            "id": "M01_L2_C4",
            "start": 143.37,
            "end": 165.66,
            "isNameSpelling": true,
            "spellWord": "Sam",
            "scriptEn": "What's his name? His name's **Sam**. **S-A-M**.",
            "optionsVi": [
              "Con mèo tên là Sam (S-A-M)",
              "Con mèo tên là Pat",
              "Con mèo tên là Max"
            ],
            "answerVi": "Con mèo tên là Sam (S-A-M)"
          },
          {
            "id": "M01_L2_C5",
            "start": 164.86,
            "end": 183.71,
            "scriptEn": "How many cats have you got? **Three**, but Sam is my favourite cat.",
            "optionsVi": [
              "Lucy có 3 con mèo",
              "Lucy có 2 con mèo",
              "Lucy có 5 con mèo"
            ],
            "answerVi": "Lucy có 3 con mèo"
          }
        ],
        "questions": [
          {
            "id": "M01_L2_1",
            "type": "input",
            "audioSegment": {
              "start": 51.16,
              "end": 87.06
            },
            "prompt": "1. How many **sisters** has Tom got? _____",
            "script": "He's got **one (1)** baby sister.",
            "answer": "1",
            "altAnswers": [
              "one"
            ]
          },
          {
            "id": "M01_L2_2",
            "type": "input",
            "isNameSpelling": true,
            "spellWord": "Pat",
            "audioSegment": {
              "start": 86.26,
              "end": 113.08
            },
            "prompt": "2. What is Lucy's **sister's name**? _____",
            "script": "Her name's **Pat** (**P-A-T**).",
            "answer": "Pat",
            "altAnswers": [
              "pat"
            ]
          },
          {
            "id": "M01_L2_3",
            "type": "input",
            "audioSegment": {
              "start": 112.28,
              "end": 144.17
            },
            "prompt": "3. How **old** is Lucy's cat? _____",
            "script": "He's **12**.",
            "answer": "12",
            "altAnswers": [
              "twelve"
            ]
          },
          {
            "id": "M01_L2_4",
            "type": "input",
            "isNameSpelling": true,
            "spellWord": "Sam",
            "audioSegment": {
              "start": 143.37,
              "end": 165.66
            },
            "prompt": "4. What is Lucy's **favourite cat's name**? _____",
            "script": "His name's **Sam** (**S-A-M**).",
            "answer": "Sam",
            "altAnswers": [
              "sam"
            ]
          },
          {
            "id": "M01_L2_5",
            "type": "input",
            "audioSegment": {
              "start": 164.86,
              "end": 183.71
            },
            "prompt": "5. How many **cats** has Lucy got? _____",
            "script": "She has got **three (3)** cats.",
            "answer": "3",
            "altAnswers": [
              "three"
            ]
          }
        ]
      },
      {
        "part": 3,
        "title": "Part 3: Listen and tick (✓) the box",
        "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để chọn hình A, B hoặc C!",
        "audioUrl": "audio/mock01_L_p3.mp3",
        "fallbackSpeech": "1. Camera under the chair. 2. Egg and chips. 3. Orange cat with black stripes. 4. Football and basketball. 5. Pink bike in the garden.",
        "step1Clips": [
          {
            "id": "M01_L3_C1",
            "start": 45.0,
            "end": 77.49,
            "scriptEn": "Is it on your desk? No. Is it on the bookcase? No. Oh, here it is. It's **under the chair**.",
            "optionsVi": [
              "Máy ảnh ở dưới cái ghế",
              "Máy ảnh trên bàn học",
              "Máy ảnh trên giá sách"
            ],
            "answerVi": "Máy ảnh ở dưới cái ghế"
          },
          {
            "id": "M01_L3_C2",
            "start": 76.69,
            "end": 107.1,
            "scriptEn": "Do you like chicken and rice? I don't like rice. My favourite food for dinner is **egg and chips**.",
            "optionsVi": [
              "Tom thích trứng rán và khoai tây chiên",
              "Tom thích cơm gà",
              "Tom thích bánh kẹp thịt"
            ],
            "answerVi": "Tom thích trứng rán và khoai tây chiên"
          },
          {
            "id": "M01_L3_C3",
            "start": 106.3,
            "end": 143.34,
            "scriptEn": "I'm drawing a picture of my cat. What colour is your cat? **He's brown and orange**.",
            "optionsVi": [
              "Jill đang vẽ con mèo màu cam vằn đen/nâu",
              "Mèo trắng vằn xám",
              "Mèo trắng vằn cam"
            ],
            "answerVi": "Jill đang vẽ con mèo màu cam vằn đen/nâu"
          },
          {
            "id": "M01_L3_C4",
            "start": 142.54,
            "end": 169.78,
            "scriptEn": "No, I can't play hockey. We play **basketball** and **football** too.",
            "optionsVi": [
              "Bill chơi bóng đá và bóng rổ",
              "Bill chơi khúc côn cầu và bóng đá",
              "Bill chơi khúc côn cầu và bóng rổ"
            ],
            "answerVi": "Bill chơi bóng đá và bóng rổ"
          },
          {
            "id": "M01_L3_C5",
            "start": 168.98,
            "end": 198.18,
            "scriptEn": "No, that's Jill's bike. **My bike's pink**. It's in the garden.",
            "optionsVi": [
              "Xe đạp của Sue màu hồng ở ngoài vườn",
              "Xe đạp sau giá để xe",
              "Xe đạp cạnh cửa"
            ],
            "answerVi": "Xe đạp của Sue màu hồng ở ngoài vườn"
          }
        ],
        "questions": [
          {
            "id": "M01_L3_1",
            "audioSegment": {
              "start": 45.0,
              "end": 77.49
            },
            "prompt": "1. Where's **Dad's camera**?",
            "optionImages": [
              {
                "letter": "A",
                "src": "images/scenes/mock01_L_p3_q1_A.png"
              },
              {
                "letter": "B",
                "src": "images/scenes/mock01_L_p3_q1_B.png"
              },
              {
                "letter": "C",
                "src": "images/scenes/mock01_L_p3_q1_C.png"
              }
            ],
            "options": [
              "A",
              "B",
              "C"
            ],
            "answer": "C",
            "script": "It's **under the chair**."
          },
          {
            "id": "M01_L3_2",
            "audioSegment": {
              "start": 76.69,
              "end": 107.1
            },
            "prompt": "2. What does **Tom** like?",
            "optionImages": [
              {
                "letter": "A",
                "src": "images/scenes/mock01_L_p3_q2_A.png"
              },
              {
                "letter": "B",
                "src": "images/scenes/mock01_L_p3_q2_B.png"
              },
              {
                "letter": "C",
                "src": "images/scenes/mock01_L_p3_q2_C.png"
              }
            ],
            "options": [
              "A",
              "B",
              "C"
            ],
            "answer": "B",
            "script": "**Egg and chips**."
          },
          {
            "id": "M01_L3_3",
            "audioSegment": {
              "start": 106.3,
              "end": 143.34
            },
            "prompt": "3. What's **Jill** drawing?",
            "optionImages": [
              {
                "letter": "A",
                "src": "images/scenes/mock01_L_p3_q3_A.png"
              },
              {
                "letter": "B",
                "src": "images/scenes/mock01_L_p3_q3_B.png"
              },
              {
                "letter": "C",
                "src": "images/scenes/mock01_L_p3_q3_C.png"
              }
            ],
            "options": [
              "A",
              "B",
              "C"
            ],
            "answer": "A",
            "script": "An **orange cat**."
          },
          {
            "id": "M01_L3_4",
            "audioSegment": {
              "start": 142.54,
              "end": 169.78
            },
            "prompt": "4. What sport does **Bill** play at school?",
            "optionImages": [
              {
                "letter": "A",
                "src": "images/scenes/mock01_L_p3_q4_A.png"
              },
              {
                "letter": "B",
                "src": "images/scenes/mock01_L_p3_q4_B.png"
              },
              {
                "letter": "C",
                "src": "images/scenes/mock01_L_p3_q4_C.png"
              }
            ],
            "options": [
              "A",
              "B",
              "C"
            ],
            "answer": "B",
            "script": "**Football and basketball**."
          },
          {
            "id": "M01_L3_5",
            "audioSegment": {
              "start": 168.98,
              "end": 198.18
            },
            "prompt": "5. Which is **Sue's bike**?",
            "optionImages": [
              {
                "letter": "A",
                "src": "images/scenes/mock01_L_p3_q5_A.png"
              },
              {
                "letter": "B",
                "src": "images/scenes/mock01_L_p3_q5_B.png"
              },
              {
                "letter": "C",
                "src": "images/scenes/mock01_L_p3_q5_C.png"
              }
            ],
            "options": [
              "A",
              "B",
              "C"
            ],
            "answer": "C",
            "script": "The **pink bike** in front of the fence."
          }
        ]
      },
      {
        "part": 4,
        "title": "Part 4: Listen and colour (Living Room Robots)",
        "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để tô màu!",
        "audioUrl": "audio/mock01_L_p4.mp3",
        "sceneKey": "mock01_L_p4",
        "idPrefix": "M01_L4",
        "fallbackSpeech": "1. Red robot under table. 2. Yellow robot under lamp. 3. Brown robot between boy and dog. 4. Pink robot behind sofa. 5. Grey robot on table.",
        "step1Clips": [
          {
            "id": "M01_L4_C1",
            "start": 40.7,
            "end": 87.66,
            "scriptEn": "There's a robot **under the table**. Colour it **red**, please.",
            "optionsVi": [
              "Tô màu đỏ con robot dưới gầm bàn",
              "Tô màu vàng con robot dưới đèn",
              "Tô màu cam con robot cạnh sofa"
            ],
            "answerVi": "Tô màu đỏ con robot dưới gầm bàn"
          },
          {
            "id": "M01_L4_C2",
            "start": 86.86,
            "end": 119.42,
            "scriptEn": "It's **under the lamp**. Can you colour it **yellow**?",
            "optionsVi": [
              "Tô màu vàng con robot dưới cây đèn",
              "Tô màu hồng con robot sau sofa",
              "Tô màu nâu con robot cạnh chó"
            ],
            "answerVi": "Tô màu vàng con robot dưới cây đèn"
          },
          {
            "id": "M01_L4_C3",
            "start": 118.62,
            "end": 155.42,
            "scriptEn": "It's **between the boy and the dog**. Can I colour it **brown**? Yes.",
            "optionsVi": [
              "Tô màu nâu con robot giữa cậu bé và con chó",
              "Tô màu đỏ con robot dưới bàn",
              "Tô màu xám con robot trên bàn"
            ],
            "answerVi": "Tô màu nâu con robot giữa cậu bé và con chó"
          },
          {
            "id": "M01_L4_C4",
            "start": 154.62,
            "end": 187.77,
            "scriptEn": "Now find the robot **behind the sofa**. Do you want to colour it **pink**? OK.",
            "optionsVi": [
              "Tô màu hồng con robot phía sau ghế sofa",
              "Tô màu vàng con robot dưới đèn",
              "Tô màu nâu con robot trên sàn"
            ],
            "answerVi": "Tô màu hồng con robot phía sau ghế sofa"
          },
          {
            "id": "M01_L4_C5",
            "start": 186.97,
            "end": 202.77,
            "scriptEn": "Now there's a robot **on the table**. Colour it **grey**, please.",
            "optionsVi": [
              "Tô màu xám con robot trên mặt bàn",
              "Tô màu đỏ con robot dưới bàn",
              "Tô màu hồng con robot sau sofa"
            ],
            "answerVi": "Tô màu xám con robot trên mặt bàn"
          }
        ],
        "questions": [
          {
            "id": "M01_L4_1",
            "type": "svg_colour",
            "audioSegment": {
              "start": 40.7,
              "end": 87.66
            },
            "prompt": "Câu 1: Tô màu chú Robot **số 1** trên tranh",
            "script": "Colour the robot **under the table** **red**.",
            "answer": "red"
          },
          {
            "id": "M01_L4_2",
            "type": "svg_colour",
            "audioSegment": {
              "start": 86.86,
              "end": 119.42
            },
            "prompt": "Câu 2: Tô màu chú Robot **số 2** trên tranh",
            "script": "Colour the robot **under the lamp** **yellow**.",
            "answer": "yellow"
          },
          {
            "id": "M01_L4_3",
            "type": "svg_colour",
            "audioSegment": {
              "start": 118.62,
              "end": 155.42
            },
            "prompt": "Câu 3: Tô màu chú Robot **số 3** trên tranh",
            "script": "Colour the robot **between the boy and the dog** **brown**.",
            "answer": "brown"
          },
          {
            "id": "M01_L4_4",
            "type": "svg_colour",
            "audioSegment": {
              "start": 154.62,
              "end": 187.77
            },
            "prompt": "Câu 4: Tô màu chú Robot **số 4** trên tranh",
            "script": "Colour the robot **behind the sofa** **pink**.",
            "answer": "pink"
          },
          {
            "id": "M01_L4_5",
            "type": "svg_colour",
            "audioSegment": {
              "start": 186.97,
              "end": 202.77
            },
            "prompt": "Câu 5: Tô màu chú Robot **số 5** trên tranh",
            "script": "Colour the robot **on the table** **grey**.",
            "answer": "grey",
            "altAnswers": [
              "gray"
            ]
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
            "id": "M01_RW1_1",
            "type": "tickcross",
            "image": "images/scenes/mock01_RW_p1_1.png",
            "prompt": "1. This is a fish.",
            "answer": "tick"
          },
          {
            "id": "M01_RW1_2",
            "type": "tickcross",
            "image": "images/scenes/mock01_RW_p1_2.png",
            "prompt": "2. These are kiwis.",
            "answer": "cross"
          },
          {
            "id": "M01_RW1_3",
            "type": "tickcross",
            "image": "images/scenes/mock01_RW_p1_3.png",
            "prompt": "3. This is a piano.",
            "answer": "tick"
          },
          {
            "id": "M01_RW1_4",
            "type": "tickcross",
            "image": "images/scenes/mock01_RW_p1_4.png",
            "prompt": "4. This is a sofa.",
            "answer": "tick"
          },
          {
            "id": "M01_RW1_5",
            "type": "tickcross",
            "image": "images/scenes/mock01_RW_p1_5.png",
            "prompt": "5. These are helicopters.",
            "answer": "cross"
          }
        ]
      },
      {
        "part": 2,
        "title": "Part 2: Look and read. Write YES or NO",
        "instruction": "Bước 1: Đọc hiểu nghĩa tiếng Việt từng câu (ẩn tranh). Đạt ≥80% sẽ mở khóa Bước 2 để nhìn tranh chọn YES / NO!",
        "sceneImage": "images/scenes/mock01_RW_p2.png",
        "step1Title": "Bước 1 / 2: Hiểu nghĩa câu nhận định (chưa mở tranh)",
        "step2ButtonText": "Tiếp tục -> Mở khóa Bước 2: Nhìn tranh chọn YES/NO",
        "step1Prep": [
          {
            "id": "M01_RW2_P1",
            "promptEn": "There are two green frogs.",
            "audioEn": "There are two green frogs.",
            "optionsVi": [
              "Có hai con ếch màu xanh lá.",
              "Có ba con vịt màu vàng.",
              "Có một con khỉ trên cây."
            ],
            "answerVi": "Có hai con ếch màu xanh lá."
          },
          {
            "id": "M01_RW2_P2",
            "promptEn": "The girl is wearing a green skirt.",
            "audioEn": "The girl is wearing a green skirt.",
            "optionsVi": [
              "Bạn gái đang mặc chân váy màu xanh lá.",
              "Bạn gái đang đội mũ đỏ.",
              "Bạn gái đang đi giày xanh."
            ],
            "answerVi": "Bạn gái đang mặc chân váy màu xanh lá."
          },
          {
            "id": "M01_RW2_P3",
            "promptEn": "Two ducks are swimming in the water.",
            "audioEn": "Two ducks are swimming in the water.",
            "optionsVi": [
              "Hai con vịt đang bơi dưới nước.",
              "Hai con cá đang nhảy.",
              "Hai con ếch đang ngủ."
            ],
            "answerVi": "Hai con vịt đang bơi dưới nước."
          },
          {
            "id": "M01_RW2_P4",
            "promptEn": "The young boy is catching a ball.",
            "audioEn": "The young boy is catching a ball.",
            "optionsVi": [
              "Cậu bé đang bắt một quả bóng.",
              "Cậu bé đang nhìn con ếch.",
              "Cậu bé đang đọc sách."
            ],
            "answerVi": "Cậu bé đang bắt một quả bóng."
          },
          {
            "id": "M01_RW2_P5",
            "promptEn": "There is a spider on some flowers.",
            "audioEn": "There is a spider on some flowers.",
            "optionsVi": [
              "Có một con nhện ở trên những bông hoa.",
              "Có một con ong trên cây.",
              "Có một con bướm trên cỏ."
            ],
            "answerVi": "Có một con nhện ở trên những bông hoa."
          }
        ],
        "questions": [
          {
            "id": "M01_RW2_1",
            "type": "yesno",
            "prompt": "1. There are two green frogs.",
            "answer": "yes"
          },
          {
            "id": "M01_RW2_2",
            "type": "yesno",
            "prompt": "2. The girl is wearing a green skirt.",
            "answer": "no"
          },
          {
            "id": "M01_RW2_3",
            "type": "yesno",
            "prompt": "3. Two ducks are swimming in the water.",
            "answer": "yes"
          },
          {
            "id": "M01_RW2_4",
            "type": "yesno",
            "prompt": "4. The young boy is catching a ball.",
            "answer": "no"
          },
          {
            "id": "M01_RW2_5",
            "type": "yesno",
            "prompt": "5. There is a spider on some flowers.",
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
            "id": "M01_RW3_1",
            "type": "input",
            "image": "images/scenes/mock01_RW_p3_1.png",
            "prompt": "1. (e, i, k, t)",
            "answer": "kite"
          },
          {
            "id": "M01_RW3_2",
            "type": "input",
            "image": "images/scenes/mock01_RW_p3_2.png",
            "prompt": "2. (r, a, n, t, i)",
            "answer": "train"
          },
          {
            "id": "M01_RW3_3",
            "type": "input",
            "image": "images/scenes/mock01_RW_p3_3.png",
            "prompt": "3. (r, t, b, o, o)",
            "answer": "robot"
          },
          {
            "id": "M01_RW3_4",
            "type": "input",
            "image": "images/scenes/mock01_RW_p3_4.png",
            "prompt": "4. (l, y, o, r, r)",
            "answer": "lorry"
          },
          {
            "id": "M01_RW3_5",
            "type": "input",
            "image": "images/scenes/mock01_RW_p3_5.png",
            "prompt": "5. (c, e, p, l, e, h, i, r, o, t)",
            "answer": "helicopter"
          }
        ]
      },
      {
        "part": 4,
        "title": "Part 4: Read this. Choose a word from the box (Lizards)",
        "instruction": "Bước 1: Hiểu từ trong kho và nghĩa các câu trong bài. Đạt ≥80% sẽ mở khóa Bước 2 để gõ từ vào đoạn văn!",
        "step1Title": "Bước 1 / 2: Hiểu từ trong kho (1A) & câu ngữ cảnh (1B)",
        "step2ButtonText": "Tiếp tục -> Mở khóa Bước 2: Đọc đoạn văn và gõ từ",
        "step1Prep": [
          {
            "id": "M01_RW4_A1",
            "section": "1A",
            "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
            "promptEn": "tail",
            "audioEn": "tail",
            "optionsVi": [
              "cái đuôi",
              "đôi chân",
              "đôi mắt"
            ],
            "answerVi": "cái đuôi"
          },
          {
            "id": "M01_RW4_A2",
            "section": "1A",
            "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
            "promptEn": "eyes",
            "audioEn": "eyes",
            "optionsVi": [
              "đôi mắt",
              "cái mũi",
              "quả trứng"
            ],
            "answerVi": "đôi mắt"
          },
          {
            "id": "M01_RW4_A3",
            "section": "1A",
            "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
            "promptEn": "eggs",
            "audioEn": "eggs",
            "optionsVi": [
              "những quả trứng",
              "những quả táo",
              "cái cây"
            ],
            "answerVi": "những quả trứng"
          },
          {
            "id": "M01_RW4_A4",
            "section": "1A",
            "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
            "promptEn": "sun",
            "audioEn": "sun",
            "optionsVi": [
              "mặt trời / ánh nắng",
              "mặt trăng",
              "cơn mưa"
            ],
            "answerVi": "mặt trời / ánh nắng"
          },
          {
            "id": "M01_RW4_A5",
            "section": "1A",
            "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
            "promptEn": "swim",
            "audioEn": "swim",
            "optionsVi": [
              "bơi lội",
              "bay lượn",
              "ngủ"
            ],
            "answerVi": "bơi lội"
          },
          {
            "id": "M01_RW4_B1",
            "section": "1B",
            "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
            "promptEn": "Lizards have got four legs and a long (1) ___.",
            "audioEn": "Lizards have got four legs and a long.",
            "optionsVi": [
              "Thằn lằn có bốn chân và một cái đuôi dài.",
              "Thằn lằn có hai cánh.",
              "Thằn lằn sống ở biển."
            ],
            "answerVi": "Thằn lằn có bốn chân và một cái đuôi dài."
          },
          {
            "id": "M01_RW4_B2",
            "section": "1B",
            "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
            "promptEn": "They have two (2) ___ on their head.",
            "audioEn": "They have two on their head.",
            "optionsVi": [
              "Chúng có hai con mắt trên đầu.",
              "Chúng có hai cái mũ.",
              "Chúng có hai cái cây."
            ],
            "answerVi": "Chúng có hai con mắt trên đầu."
          },
          {
            "id": "M01_RW4_B3",
            "section": "1B",
            "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
            "promptEn": "Their babies come from (3) ___.",
            "audioEn": "Their babies come from.",
            "optionsVi": [
              "Con của chúng nở ra từ trứng.",
              "Con của chúng ăn táo.",
              "Con của chúng đi học."
            ],
            "answerVi": "Con của chúng nở ra từ trứng."
          },
          {
            "id": "M01_RW4_B4",
            "section": "1B",
            "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
            "promptEn": "Lizards like sitting in the (4) ___ on hot days.",
            "audioEn": "Lizards like sitting in the on hot days.",
            "optionsVi": [
              "Thằn lằn thích ngồi phơi nắng vào những ngày nóng.",
              "Thằn lằn thích ngủ trong tủ.",
              "Thằn lằn thích chơi bóng."
            ],
            "answerVi": "Thằn lằn thích ngồi phơi nắng vào những ngày nóng."
          },
          {
            "id": "M01_RW4_B5",
            "section": "1B",
            "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
            "promptEn": "They can run and they can (5) ___.",
            "audioEn": "They can run and they can.",
            "optionsVi": [
              "Chúng có thể chạy và có thể bơi.",
              "Chúng có thể lái xe.",
              "Chúng có thể đọc sách."
            ],
            "answerVi": "Chúng có thể chạy và có thể bơi."
          }
        ],
        "wordBank": [
          {
            "word": "legs",
            "image": "images/vocab/wb_mock01_legs.png",
            "isExample": true
          },
          {
            "word": "tree",
            "image": "images/vocab/wb_mock01_tree.png"
          },
          {
            "word": "eyes",
            "image": "images/vocab/wb_mock01_eyes.png"
          },
          {
            "word": "swim",
            "image": "images/vocab/wb_mock01_swim.png"
          },
          {
            "word": "apples",
            "image": "images/vocab/wb_mock01_apples.png"
          },
          {
            "word": "eggs",
            "image": "images/vocab/wb_mock01_eggs.png"
          },
          {
            "word": "sun",
            "image": "images/vocab/wb_mock01_sun.png"
          },
          {
            "word": "tail",
            "image": "images/vocab/wb_mock01_tail.png"
          }
        ],
        "passage": "Lizards have got four **(Ví dụ: legs)**, a long **(1) ___** and two **(2) ___**. Their babies come from **(3) ___**. Lizards like sitting in the **(4) ___** on hot days. They can run and they can **(5) ___** but they cannot fly.",
        "questions": [
          {
            "id": "M01_RW4_1",
            "type": "input",
            "isWordBankInput": true,
            "prompt": "Chỗ trống (1)",
            "answer": "tail"
          },
          {
            "id": "M01_RW4_2",
            "type": "input",
            "isWordBankInput": true,
            "prompt": "Chỗ trống (2)",
            "answer": "eyes"
          },
          {
            "id": "M01_RW4_3",
            "type": "input",
            "isWordBankInput": true,
            "prompt": "Chỗ trống (3)",
            "answer": "eggs"
          },
          {
            "id": "M01_RW4_4",
            "type": "input",
            "isWordBankInput": true,
            "prompt": "Chỗ trống (4)",
            "answer": "sun"
          },
          {
            "id": "M01_RW4_5",
            "type": "input",
            "isWordBankInput": true,
            "prompt": "Chỗ trống (5)",
            "answer": "swim"
          }
        ]
      },
      {
        "part": 5,
        "title": "Part 5: Look at the pictures and read the questions. Write one-word answers",
        "instruction": "Bước 1: Hiểu nghĩa các câu hỏi. Đạt ≥80% sẽ mở khóa Bước 2 để xem 3 tranh câu chuyện và trả lời 1 từ!",
        "storyImages": [
          "images/scenes/mock01_RW_p5_1.png",
          "images/scenes/mock01_RW_p5_2.png",
          "images/scenes/mock01_RW_p5_3.png"
        ],
        "step1Title": "Bước 1 / 2: Hiểu nghĩa câu hỏi trước khi xem tranh",
        "step1Prep": [
          {
            "id": "M01_RW5_P1",
            "promptEn": "What colour is the bird?",
            "audioEn": "What colour is the bird?",
            "optionsVi": [
              "Con chim màu gì?",
              "Con chim đang ở đâu?",
              "Có mấy con chim?"
            ],
            "answerVi": "Con chim màu gì?"
          },
          {
            "id": "M01_RW5_P2",
            "promptEn": "Which animal is in the water?",
            "audioEn": "Which animal is in the water?",
            "optionsVi": [
              "Con vật nào đang ở dưới nước?",
              "Con vật nào trên cây?",
              "Con vật nào đang bay?"
            ],
            "answerVi": "Con vật nào đang ở dưới nước?"
          },
          {
            "id": "M01_RW5_P3",
            "promptEn": "Where is the snake?",
            "audioEn": "Where is the snake?",
            "optionsVi": [
              "Con rắn đang ở đâu?",
              "Con rắn màu gì?",
              "Con rắn đang ngủ phải không?"
            ],
            "answerVi": "Con rắn đang ở đâu?"
          },
          {
            "id": "M01_RW5_P4",
            "promptEn": "What has the monkey got?",
            "audioEn": "What has the monkey got?",
            "optionsVi": [
              "Con khỉ đang cầm cái gì?",
              "Con khỉ đang ở đâu?",
              "Con khỉ màu gì?"
            ],
            "answerVi": "Con khỉ đang cầm cái gì?"
          },
          {
            "id": "M01_RW5_P5",
            "promptEn": "Who is taking a photo?",
            "audioEn": "Who is taking a photo?",
            "optionsVi": [
              "Ai đang chụp ảnh?",
              "Ai đang bơi?",
              "Ai đang ăn dừa?"
            ],
            "answerVi": "Ai đang chụp ảnh?"
          }
        ],
        "questions": [
          {
            "id": "M01_RW5_1",
            "type": "input",
            "prompt": "1. What colour is the bird? (Picture 1) → _____ and blue",
            "answer": "red",
            "altAnswers": []
          },
          {
            "id": "M01_RW5_2",
            "type": "input",
            "prompt": "2. Which animal is in the water? (Picture 2) → the _____",
            "answer": "monkey",
            "altAnswers": []
          },
          {
            "id": "M01_RW5_3",
            "type": "input",
            "prompt": "3. Where is the snake? (Picture 2) → in the _____",
            "answer": "tree",
            "altAnswers": []
          },
          {
            "id": "M01_RW5_4",
            "type": "input",
            "prompt": "4. What has the monkey got? (Picture 3) → a _____",
            "answer": "coconut",
            "altAnswers": []
          },
          {
            "id": "M01_RW5_5",
            "type": "input",
            "prompt": "5. Who is taking a photo? (Picture 3) → the _____",
            "answer": "man",
            "altAnswers": []
          }
        ]
      }
    ]
  },
  "speaking": {
    "interactive": {
      "sceneImage": "images/scenes/mock01_S_scene.png",
      "hotspots": {
        "girl": {
          "x": 78,
          "y": 58,
          "r": 12,
          "label": "the girl"
        },
        "mirror": {
          "x": 47,
          "y": 37,
          "r": 9,
          "label": "the mirror"
        },
        "books": {
          "x": 23,
          "y": 21,
          "r": 11,
          "label": "the books"
        },
        "dolls": {
          "x": 28,
          "y": 58,
          "r": 11,
          "label": "the dolls"
        },
        "bird": {
          "x": 61,
          "y": 48,
          "r": 8,
          "label": "the bird"
        },
        "ball": {
          "x": 45,
          "y": 90,
          "r": 8,
          "label": "the ball"
        },
        "robot": {
          "x": 69,
          "y": 89,
          "r": 9,
          "label": "the robot"
        },
        "lamp": {
          "x": 12,
          "y": 54,
          "r": 9,
          "label": "the lamp"
        },
        "chair": {
          "x": 79,
          "y": 76,
          "r": 11,
          "label": "the chair"
        }
      },
      "pointHotspotKeys": [
        "mirror",
        "books"
      ],
      "dropZones": {
        "between_ball_robot": {
          "x": 57,
          "y": 90,
          "r": 12,
          "label": "giữa quả bóng và người máy"
        },
        "behind_chair": {
          "x": 86,
          "y": 76,
          "r": 12,
          "label": "phía sau cái ghế"
        }
      },
      "part1Cards": [
        {
          "id": "chicken",
          "label": "chicken",
          "image": "images/scenes/obj_mock01_chicken.png"
        },
        {
          "id": "rubber",
          "label": "rubber",
          "image": "images/scenes/obj_mock01_rubber.png"
        },
        {
          "id": "football",
          "label": "football",
          "image": "images/scenes/obj_mock01_football.png"
        },
        {
          "id": "clock",
          "label": "clock",
          "image": "images/scenes/obj_mock01_clock.png"
        },
        {
          "id": "guitar",
          "label": "guitar",
          "image": "images/scenes/obj_mock01_guitar.png"
        },
        {
          "id": "apple",
          "label": "apple",
          "image": "images/scenes/obj_mock01_apple.png"
        },
        {
          "id": "hat",
          "label": "hat",
          "image": "images/scenes/obj_mock01_hat.png"
        },
        {
          "id": "shoe",
          "label": "shoe",
          "image": "images/scenes/obj_mock01_shoe.png"
        }
      ],
      "steps": [
        {
          "id": "SP_INTRO",
          "partLabel": "Mở đầu (Greeting)",
          "mode": "speak",
          "examinerEn": "Hello. My name's Jane. What's your name?",
          "questionVi": "Xin chào. Tên của cô là Jane. Tên của con là gì?",
          "backupEn": "Is your name Minh?",
          "evalType": "open",
          "topic": "name",
          "sampleAnswer": "My name's Minh."
        },
        {
          "id": "SP_P1_INTRO",
          "partLabel": "Part 1: Làm quen tranh",
          "mode": "scene_intro",
          "highlightKey": "girl",
          "examinerEn": "Look at this picture. This is a girl's bedroom. The girl is reading a book. Here's the girl.",
          "hintVi": "Nhìn tranh phòng ngủ: Đây là bạn gái đang đọc sách."
        },
        {
          "id": "SP_P1_MIRROR",
          "partLabel": "Part 1: Chạm đồ vật 1/2",
          "mode": "point_scene",
          "targetKey": "mirror",
          "examinerEn": "Where's the mirror?",
          "questionVi": "Cái gương ở đâu?",
          "backupEn": "Is this the mirror?",
          "hintVi": "Con hãy bấm chạm vào cái gương trên tường nhé!"
        },
        {
          "id": "SP_P1_BOOKS",
          "partLabel": "Part 1: Chạm đồ vật 2/2",
          "mode": "point_scene",
          "targetKey": "books",
          "examinerEn": "Where are the books?",
          "questionVi": "Những quyển sách ở đâu?",
          "backupEn": "Are these the books?",
          "hintVi": "Con hãy bấm chạm vào những quyển sách trên giá nhé!"
        },
        {
          "id": "SP_P1_CHICKEN",
          "partLabel": "Part 1: Thẻ đồ vật 1/2 – Chicken",
          "mode": "pick_and_place",
          "cardId": "chicken",
          "dropZoneKey": "between_ball_robot",
          "pickExaminerEn": "Now look at these. Which is the chicken?",
          "pickHintVi": "Tìm và chạm đúng thẻ con gà (chicken) trong 8 thẻ.",
          "placeExaminerEn": "Now you put the chicken between the ball and the robot.",
          "placeBackupEn": "Where's the ball and the robot? Between the ball and the robot.",
          "placeHintVi": "Kéo thả thẻ con gà đặt giữa quả bóng và người máy."
        },
        {
          "id": "SP_P1_SHOE",
          "partLabel": "Part 1: Thẻ đồ vật 2/2 – Shoe",
          "mode": "pick_and_place",
          "cardId": "shoe",
          "dropZoneKey": "behind_chair",
          "pickExaminerEn": "Which is the shoe?",
          "pickHintVi": "Tìm và chạm đúng thẻ chiếc giày (shoe) trong 8 thẻ.",
          "placeExaminerEn": "Put the shoe behind the chair.",
          "placeBackupEn": "Where's the chair? Behind the chair.",
          "placeHintVi": "Kéo thả thẻ chiếc giày đặt phía sau cái ghế."
        },
        {
          "id": "SP_P2_DOLLS_1",
          "partLabel": "Part 2: Chi tiết tranh (Dolls – Câu 1/3)",
          "mode": "scene_speak",
          "highlightKey": "dolls",
          "examinerEn": "Now, what's this?",
          "questionVi": "Đây là cái gì?",
          "backupEn": "Is it a doll?",
          "evalType": "fixed",
          "keywords": [
            "doll",
            "dolls"
          ],
          "sampleAnswer": "It's a doll."
        },
        {
          "id": "SP_P2_DOLLS_2",
          "partLabel": "Part 2: Chi tiết tranh (Dolls – Câu 2/3)",
          "mode": "scene_speak",
          "highlightKey": "dolls",
          "examinerEn": "What colour is it?",
          "questionVi": "Nó màu gì?",
          "backupEn": "Is it pink or blue?",
          "evalType": "fixed",
          "keywords": [
            "pink"
          ],
          "sampleAnswer": "It's pink."
        },
        {
          "id": "SP_P2_DOLLS_3",
          "partLabel": "Part 2: Chi tiết tranh (Dolls – Câu 3/3)",
          "mode": "scene_speak",
          "highlightKey": "dolls",
          "examinerEn": "How many dolls are there?",
          "questionVi": "Có bao nhiêu con búp bê?",
          "backupEn": "Are there two or three?",
          "evalType": "fixed",
          "keywords": [
            "two",
            "2"
          ],
          "sampleAnswer": "There are two dolls."
        },
        {
          "id": "SP_P2_BIRD",
          "partLabel": "Part 2: Chi tiết tranh (Bird)",
          "mode": "scene_speak",
          "highlightKey": "bird",
          "examinerEn": "What's the bird doing?",
          "questionVi": "Con chim đang làm gì?",
          "backupEn": "Is it singing?",
          "evalType": "fixed",
          "keywords": [
            "sing",
            "singing",
            "standing",
            "sitting"
          ],
          "sampleAnswer": "It's singing."
        },
        {
          "id": "SP_P2_GIRL",
          "partLabel": "Part 2: Chi tiết tranh (Girl)",
          "mode": "scene_speak",
          "highlightKey": "girl",
          "examinerEn": "Tell me about the girl.",
          "questionVi": "Hãy kể cho cô về bạn gái.",
          "backupEn": "What's she doing?",
          "evalType": "fixed",
          "keywords": [
            "reading",
            "book",
            "sitting",
            "smiling",
            "yellow",
            "girl",
            "she"
          ],
          "sampleAnswer": "She's reading a book."
        },
        {
          "id": "SP_P3_RUBBER_1",
          "partLabel": "Part 3.1: Object Card – Rubber (1/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_mock01_rubber.png",
          "examinerEn": "What's this?",
          "questionVi": "Đây là cái gì?",
          "backupEn": "Is it a rubber?",
          "evalType": "fixed",
          "keywords": [
            "rubber",
            "eraser"
          ],
          "sampleAnswer": "It's a rubber."
        },
        {
          "id": "SP_P3_RUBBER_2",
          "partLabel": "Part 3.1: Object Card – Rubber (2/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_mock01_rubber.png",
          "examinerEn": "Have you got a rubber?",
          "questionVi": "Con có cục tẩy không?",
          "backupEn": "Yes or no?",
          "evalType": "open",
          "topic": "yesno",
          "sampleAnswer": "Yes, I have."
        },
        {
          "id": "SP_P3_RUBBER_3",
          "partLabel": "Part 3.1: Object Card – Rubber (3/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_mock01_rubber.png",
          "examinerEn": "What colour is this rubber?",
          "questionVi": "Cục tẩy này màu gì?",
          "backupEn": "Is it pink or blue?",
          "evalType": "fixed",
          "keywords": [
            "pink",
            "blue",
            "white",
            "red"
          ],
          "sampleAnswer": "It's pink and blue."
        },
        {
          "id": "SP_P3_FOOTBALL_1",
          "partLabel": "Part 3.2: Object Card – Football (1/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_mock01_football.png",
          "examinerEn": "What's this?",
          "questionVi": "Đây là cái gì?",
          "backupEn": "Is it a football?",
          "evalType": "fixed",
          "keywords": [
            "football",
            "ball"
          ],
          "sampleAnswer": "It's a football."
        },
        {
          "id": "SP_P3_FOOTBALL_2",
          "partLabel": "Part 3.2: Object Card – Football (2/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_mock01_football.png",
          "examinerEn": "Do you play football?",
          "questionVi": "Con có chơi bóng đá không?",
          "backupEn": "Yes or no?",
          "evalType": "open",
          "topic": "yesno",
          "sampleAnswer": "Yes, I do."
        },
        {
          "id": "SP_P3_FOOTBALL_3",
          "partLabel": "Part 3.2: Object Card – Football (3/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_mock01_football.png",
          "examinerEn": "What sport do you play at school?",
          "questionVi": "Ở trường con chơi môn thể thao nào?",
          "backupEn": "Do you play basketball?",
          "evalType": "open",
          "topic": "sport",
          "sampleAnswer": "I play basketball."
        },
        {
          "id": "SP_P3_GUITAR_1",
          "partLabel": "Part 3.3: Object Card – Guitar (1/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_mock01_guitar.png",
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
          "partLabel": "Part 3.3: Object Card – Guitar (2/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_mock01_guitar.png",
          "examinerEn": "Can you play the guitar?",
          "questionVi": "Con có biết chơi đàn ghi-ta không?",
          "backupEn": "Yes or no?",
          "evalType": "open",
          "topic": "yesno",
          "sampleAnswer": "No, I can't."
        },
        {
          "id": "SP_P3_APPLE_1",
          "partLabel": "Part 3.4: Object Card – Apple (1/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_mock01_apple.png",
          "examinerEn": "What's this?",
          "questionVi": "Đây là quả gì?",
          "backupEn": "Is it an apple?",
          "evalType": "fixed",
          "keywords": [
            "apple"
          ],
          "sampleAnswer": "It's an apple."
        },
        {
          "id": "SP_P3_APPLE_2",
          "partLabel": "Part 3.4: Object Card – Apple (2/3)",
          "mode": "card_speak",
          "cardImage": "images/scenes/obj_mock01_apple.png",
          "examinerEn": "Do you eat apples?",
          "questionVi": "Con có ăn táo không?",
          "backupEn": "Yes or no?",
          "evalType": "open",
          "topic": "yesno",
          "sampleAnswer": "Yes, I do."
        },
        {
          "id": "SP_P4_1",
          "partLabel": "Part 4: Câu hỏi cá nhân (1/3)",
          "mode": "speak",
          "examinerEn": "Now, how old are you?",
          "questionVi": "Con bao nhiêu tuổi?",
          "backupEn": "Are you eight, nine?",
          "evalType": "open",
          "topic": "age",
          "sampleAnswer": "I'm eight years old."
        },
        {
          "id": "SP_P4_2",
          "partLabel": "Part 4: Câu hỏi cá nhân (2/3)",
          "mode": "speak",
          "examinerEn": "How many brothers and sisters have you got?",
          "questionVi": "Con có bao nhiêu anh chị em?",
          "backupEn": "Have you got a sister or a brother?",
          "evalType": "open",
          "topic": "family",
          "sampleAnswer": "I've got one sister."
        },
        {
          "id": "SP_P4_3",
          "partLabel": "Part 4: Câu hỏi cá nhân (3/3)",
          "mode": "speak",
          "examinerEn": "Is your house big or small?",
          "questionVi": "Nhà con to hay nhỏ?",
          "backupEn": "Is your house big?",
          "evalType": "open",
          "topic": "size",
          "sampleAnswer": "My house is small."
        },
        {
          "id": "SP_END",
          "partLabel": "Hoàn thành bài thi Nói",
          "mode": "finish",
          "examinerEn": "OK. Thank you. Goodbye!",
          "hintVi": "Tuyệt vời! Con đã hoàn thành trọn vẹn bài thi Speaking Mock Test 01!"
        }
      ]
    },
    "parts": [
      {
        "part": 1,
        "title": "Part 1: Bedroom Scene & Object Cards",
        "questions": [
          {
            "id": "M01_S1",
            "prompt": "Where's the mirror/books? Put the chicken between ball & robot, shoe behind chair.",
            "sampleAnswer": "Here it is."
          }
        ]
      },
      {
        "part": 2,
        "title": "Part 2: Questions about Bedroom Scene",
        "questions": [
          {
            "id": "M01_S2",
            "prompt": "What's this? (pink dolls) / What's the bird doing? / Tell me about the girl.",
            "sampleAnswer": "There are two pink dolls. The bird is singing. The girl is reading a book."
          }
        ]
      },
      {
        "part": 3,
        "title": "Part 3: Object Cards",
        "questions": [
          {
            "id": "M01_S3",
            "prompt": "Rubber / Football / Guitar / Apple",
            "sampleAnswer": "It's a rubber. I play basketball."
          }
        ]
      },
      {
        "part": 4,
        "title": "Part 4: Personal Questions",
        "questions": [
          {
            "id": "M01_S4",
            "prompt": "How old are you? / Brothers & sisters? / House big or small?",
            "sampleAnswer": "Eight. One sister. Small."
          }
        ]
      }
    ]
  }
}
];
