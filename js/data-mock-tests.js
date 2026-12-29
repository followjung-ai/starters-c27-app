/**
 * MOCK TESTS 01–04 – GOLD STANDARD 100% ẢNH 2D + MP3 GỐC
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
  },
  {
    "id": "MOCK_02",
    "series": "Mock Tests & Final Test (Collins + PLUS)",
    "seriesKey": "mock",
    "name": "Mock Test 02 – Collins Pre A1 Starters (Test 2)",
    "subtitle": "Park & Classroom • Alex's Friends • Beach Balls • Trees • Farm Speaking",
    "badge": "⭐ Chuẩn MP3 gốc",
    "listening": {
      "parts": [
        {
          "part": 1,
          "title": "Part 1: Listen and draw lines",
          "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để nối tên 5 bạn nhỏ!",
          "audioUrl": "audio/mock02_L_p1.mp3",
          "sceneKey": "mock02_L_p1",
          "idPrefix": "M02_L1",
          "fallbackSpeech": "1. Anna. 2. Mrs Lucy. 3. Tom. 4. Sue. 5. Bill.",
          "step1Clips": [
            {
              "id": "M02_L1_C1",
              "start": 65.98,
              "end": 91.19,
              "scriptEn": "And there's my friend **Anna**. Where is she? She's **writing some numbers on the board**.",
              "optionsVi": [
                "Anna đang ngồi trên ghế đọc sách",
                "Anna đang đạp xe",
                "Anna đang ăn kem"
              ],
              "answerVi": "Anna đang ngồi trên ghế đọc sách"
            },
            {
              "id": "M02_L1_C2",
              "start": 90.39,
              "end": 107.54,
              "scriptEn": "What's your teacher's name? Mrs **Lucy**. She's smiling in the photo.",
              "optionsVi": [
                "Cô Lucy đang đứng vẫy tay/mỉm cười",
                "Cô Lucy đang đi xe đạp",
                "Cô Lucy đang dắt chó"
              ],
              "answerVi": "Cô Lucy đang đứng vẫy tay/mỉm cười"
            },
            {
              "id": "M02_L1_C3",
              "start": 106.74,
              "end": 131.87,
              "scriptEn": "And who's that boy? He's got brown hair and glasses. That's **Tom**.",
              "optionsVi": [
                "Tom là cậu bé đang đi xe đạp",
                "Tom là cậu bé ăn kem",
                "Tom là bạn gái dắt chó"
              ],
              "answerVi": "Tom là cậu bé đang đi xe đạp"
            },
            {
              "id": "M02_L1_C4",
              "start": 131.07,
              "end": 150.5,
              "scriptEn": "One girl isn't looking at the teacher. That's **Sue**.",
              "optionsVi": [
                "Sue là bạn gái đang dắt chó",
                "Sue đang đọc sách",
                "Sue đang đạp xe"
              ],
              "answerVi": "Sue là bạn gái đang dắt chó"
            },
            {
              "id": "M02_L1_C5",
              "start": 149.7,
              "end": 166.87,
              "scriptEn": "Can you see **Bill**? He's **writing in his book**.",
              "optionsVi": [
                "Bill là cậu bé đang cầm kem",
                "Bill đang đạp xe",
                "Bill đang đứng vẫy tay"
              ],
              "answerVi": "Bill là cậu bé đang cầm kem"
            }
          ],
          "questions": [
            {
              "id": "M02_L1_1",
              "type": "svg_match",
              "audioSegment": {
                "start": 65.98,
                "end": 91.19
              },
              "prompt": "Câu 1: Nối tên cho điểm **số 1** trên tranh",
              "script": "**Anna** is in the picture.",
              "answer": "Anna"
            },
            {
              "id": "M02_L1_2",
              "type": "svg_match",
              "audioSegment": {
                "start": 90.39,
                "end": 107.54
              },
              "prompt": "Câu 2: Nối tên cho điểm **số 2** trên tranh",
              "script": "**Lucy** is smiling.",
              "answer": "Lucy"
            },
            {
              "id": "M02_L1_3",
              "type": "svg_match",
              "audioSegment": {
                "start": 106.74,
                "end": 131.87
              },
              "prompt": "Câu 3: Nối tên cho điểm **số 3** trên tranh",
              "script": "**Tom** is the boy.",
              "answer": "Tom"
            },
            {
              "id": "M02_L1_4",
              "type": "svg_match",
              "audioSegment": {
                "start": 131.07,
                "end": 150.5
              },
              "prompt": "Câu 4: Nối tên cho điểm **số 4** trên tranh",
              "script": "**Sue** is the girl.",
              "answer": "Sue"
            },
            {
              "id": "M02_L1_5",
              "type": "svg_match",
              "audioSegment": {
                "start": 149.7,
                "end": 166.87
              },
              "prompt": "Câu 5: Nối tên cho điểm **số 5** trên tranh",
              "script": "**Bill** is the boy.",
              "answer": "Bill"
            }
          ]
        },
        {
          "part": 2,
          "title": "Part 2: Listen and write a name or a number",
          "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để điền Tên hoặc Số!",
          "audioUrl": "audio/mock02_L_p2.mp3",
          "fallbackSpeech": "1. 7. 2. Grace (G-R-A-C-E). 3. 6. 4. Ben (B-E-N). 5. 19.",
          "step1Clips": [
            {
              "id": "M02_L2_C1",
              "start": 45.78,
              "end": 84.88,
              "scriptEn": "How old are you, Alex? I'm **seven**.",
              "optionsVi": [
                "Alex 7 tuổi",
                "Alex 8 tuổi",
                "Alex 6 tuổi"
              ],
              "answerVi": "Alex 7 tuổi"
            },
            {
              "id": "M02_L2_C2",
              "start": 84.08,
              "end": 100.38,
              "scriptEn": "Her name's **Grace**. **G-R-A-C-E**.",
              "optionsVi": [
                "Tên chị họ là Grace (G-R-A-C-E)",
                "Tên là Jill",
                "Tên là Kim"
              ],
              "answerVi": "Tên chị họ là Grace (G-R-A-C-E)",
              "isNameSpelling": true,
              "spellWord": "Grace"
            },
            {
              "id": "M02_L2_C3",
              "start": 99.58,
              "end": 146.88,
              "scriptEn": "How many friends have you got? I've got **six** friends.",
              "optionsVi": [
                "Alex có 6 người bạn",
                "Có 7 người bạn",
                "Có 19 người bạn"
              ],
              "answerVi": "Alex có 6 người bạn"
            },
            {
              "id": "M02_L2_C4",
              "start": 146.08,
              "end": 182.05,
              "scriptEn": "The boy with black hair. His name's **Ben**. **B-E-N**.",
              "optionsVi": [
                "Cậu bé tên là Ben (B-E-N)",
                "Cậu bé tên là Tom",
                "Cậu bé tên là Sam"
              ],
              "answerVi": "Cậu bé tên là Ben (B-E-N)",
              "isNameSpelling": true,
              "spellWord": "Ben"
            },
            {
              "id": "M02_L2_C5",
              "start": 181.25,
              "end": 195.0,
              "scriptEn": "How many children are in your class? **Nineteen**.",
              "optionsVi": [
                "Có 19 học sinh trong lớp",
                "Có 9 học sinh",
                "Có 16 học sinh"
              ],
              "answerVi": "Có 19 học sinh trong lớp"
            }
          ],
          "questions": [
            {
              "id": "M02_L2_1",
              "type": "input",
              "audioSegment": {
                "start": 45.78,
                "end": 84.88
              },
              "prompt": "1. How **old** is Alex? _____",
              "script": "I'm **seven (7)**.",
              "answer": "7",
              "altAnswers": [
                "seven"
              ]
            },
            {
              "id": "M02_L2_2",
              "type": "input",
              "audioSegment": {
                "start": 84.08,
                "end": 100.38
              },
              "prompt": "2. What is **Alex's cousin's name**? _____",
              "script": "Her name's **Grace** (**G-R-A-C-E**).",
              "answer": "Grace",
              "altAnswers": [
                "grace"
              ],
              "isNameSpelling": true,
              "spellWord": "Grace"
            },
            {
              "id": "M02_L2_3",
              "type": "input",
              "audioSegment": {
                "start": 99.58,
                "end": 146.88
              },
              "prompt": "3. How many **friends** has Alex got? _____",
              "script": "I've got **six (6)** friends.",
              "answer": "6",
              "altAnswers": [
                "six"
              ]
            },
            {
              "id": "M02_L2_4",
              "type": "input",
              "audioSegment": {
                "start": 146.08,
                "end": 182.05
              },
              "prompt": "4. What is the **boy's name**? _____",
              "script": "His name's **Ben** (**B-E-N**).",
              "answer": "Ben",
              "altAnswers": [
                "ben"
              ],
              "isNameSpelling": true,
              "spellWord": "Ben"
            },
            {
              "id": "M02_L2_5",
              "type": "input",
              "audioSegment": {
                "start": 181.25,
                "end": 195.0
              },
              "prompt": "5. How many **children** are in Alex's class? _____",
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
          "audioUrl": "audio/mock02_L_p3.mp3",
          "fallbackSpeech": "1. Baseball. 2. Tigers. 3. Jeans & white T-shirt. 4. Fish, potatoes and green beans. 5. Blue jacket.",
          "step1Clips": [
            {
              "id": "M02_L3_C1",
              "start": 48.71,
              "end": 84.29,
              "scriptEn": "Are they riding bikes? No. **He's playing baseball** with Alex.",
              "optionsVi": [
                "Nick đang chơi bóng chày với Alex",
                "Nick đang đi xe đạp",
                "Nick đang chơi bóng bàn"
              ],
              "answerVi": "Nick đang chơi bóng chày với Alex"
            },
            {
              "id": "M02_L3_C2",
              "start": 83.49,
              "end": 112.01,
              "scriptEn": "Do you like horses? No. Giraffes? No. **I like tigers**.",
              "optionsVi": [
                "Sue thích những con hổ",
                "Sue thích ngựa",
                "Sue thích hươu cao cổ"
              ],
              "answerVi": "Sue thích những con hổ"
            },
            {
              "id": "M02_L3_C3",
              "start": 111.21,
              "end": 138.03,
              "scriptEn": "Is Matt wearing jeans? Yes. He's wearing **jeans and a white T-shirt**.",
              "optionsVi": [
                "Matt mặc quần bò và áo phông trắng",
                "Matt đội mũ",
                "Matt đeo kính"
              ],
              "answerVi": "Matt mặc quần bò và áo phông trắng"
            },
            {
              "id": "M02_L3_C4",
              "start": 137.23,
              "end": 166.98,
              "scriptEn": "Can I have **fish**, please? You can have **potatoes and green beans**.",
              "optionsVi": [
                "Pat ăn cá, khoai tây và đậu xanh",
                "Pat ăn burger và khoai tây chiên",
                "Pat ăn gà"
              ],
              "answerVi": "Pat ăn cá, khoai tây và đậu xanh"
            },
            {
              "id": "M02_L3_C5",
              "start": 166.18,
              "end": 197.09,
              "scriptEn": "Where's my jacket? Is it green or brown? **It's blue**.",
              "optionsVi": [
                "Áo khoác của bà màu xanh dương",
                "Áo khoác màu xanh lá",
                "Áo khoác màu nâu"
              ],
              "answerVi": "Áo khoác của bà màu xanh dương"
            }
          ],
          "questions": [
            {
              "id": "M02_L3_1",
              "audioSegment": {
                "start": 48.71,
                "end": 84.29
              },
              "prompt": "1. What's **Nick** doing?",
              "optionImages": [
                {
                  "letter": "A",
                  "src": "images/scenes/mock02_L_p3_q1_A.png"
                },
                {
                  "letter": "B",
                  "src": "images/scenes/mock02_L_p3_q1_B.png"
                },
                {
                  "letter": "C",
                  "src": "images/scenes/mock02_L_p3_q1_C.png"
                }
              ],
              "options": [
                "A",
                "B",
                "C"
              ],
              "answer": "B",
              "script": "He's playing **baseball**."
            },
            {
              "id": "M02_L3_2",
              "audioSegment": {
                "start": 83.49,
                "end": 112.01
              },
              "prompt": "2. Which **animal** does Sue like?",
              "optionImages": [
                {
                  "letter": "A",
                  "src": "images/scenes/mock02_L_p3_q2_A.png"
                },
                {
                  "letter": "B",
                  "src": "images/scenes/mock02_L_p3_q2_B.png"
                },
                {
                  "letter": "C",
                  "src": "images/scenes/mock02_L_p3_q2_C.png"
                }
              ],
              "options": [
                "A",
                "B",
                "C"
              ],
              "answer": "A",
              "script": "I like **tigers**."
            },
            {
              "id": "M02_L3_3",
              "audioSegment": {
                "start": 111.21,
                "end": 138.03
              },
              "prompt": "3. What's **Matt** wearing?",
              "optionImages": [
                {
                  "letter": "A",
                  "src": "images/scenes/mock02_L_p3_q3_A.png"
                },
                {
                  "letter": "B",
                  "src": "images/scenes/mock02_L_p3_q3_B.png"
                },
                {
                  "letter": "C",
                  "src": "images/scenes/mock02_L_p3_q3_C.png"
                }
              ],
              "options": [
                "A",
                "B",
                "C"
              ],
              "answer": "C",
              "script": "**Jeans** and a **white T-shirt**."
            },
            {
              "id": "M02_L3_4",
              "audioSegment": {
                "start": 137.23,
                "end": 166.98
              },
              "prompt": "4. What's **Pat** having for dinner?",
              "optionImages": [
                {
                  "letter": "A",
                  "src": "images/scenes/mock02_L_p3_q4_A.png"
                },
                {
                  "letter": "B",
                  "src": "images/scenes/mock02_L_p3_q4_B.png"
                },
                {
                  "letter": "C",
                  "src": "images/scenes/mock02_L_p3_q4_C.png"
                }
              ],
              "options": [
                "A",
                "B",
                "C"
              ],
              "answer": "C",
              "script": "**Fish, potatoes and green beans**."
            },
            {
              "id": "M02_L3_5",
              "audioSegment": {
                "start": 166.18,
                "end": 197.09
              },
              "prompt": "5. What **colour** is Grandma's jacket?",
              "optionImages": [
                {
                  "letter": "A",
                  "src": "images/scenes/mock02_L_p3_q5_A.png"
                },
                {
                  "letter": "B",
                  "src": "images/scenes/mock02_L_p3_q5_B.png"
                },
                {
                  "letter": "C",
                  "src": "images/scenes/mock02_L_p3_q5_C.png"
                }
              ],
              "options": [
                "A",
                "B",
                "C"
              ],
              "answer": "B",
              "script": "It's **blue**."
            }
          ]
        },
        {
          "part": 4,
          "title": "Part 4: Listen and colour",
          "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để tô màu!",
          "audioUrl": "audio/mock02_L_p4.mp3",
          "sceneKey": "mock02_L_p4",
          "idPrefix": "M02_L4",
          "fallbackSpeech": "1. Blue. 2. Orange. 3. Purple. 4. Yellow. 5. Pink.",
          "step1Clips": [
            {
              "id": "M02_L4_C1",
              "start": 44.46,
              "end": 82.06,
              "scriptEn": "Can you colour it **blue**? Yes.",
              "optionsVi": [
                "Tô màu xanh dương (blue) cho hình số 1",
                "Tô màu cam cho hình số 1",
                "Tô màu đỏ cho hình số 1"
              ],
              "answerVi": "Tô màu xanh dương (blue) cho hình số 1"
            },
            {
              "id": "M02_L4_C2",
              "start": 81.26,
              "end": 112.78,
              "scriptEn": "Can you colour it **orange**? Yes.",
              "optionsVi": [
                "Tô màu cam (orange) cho hình số 2",
                "Tô màu vàng cho hình số 2",
                "Tô màu tím cho hình số 2"
              ],
              "answerVi": "Tô màu cam (orange) cho hình số 2"
            },
            {
              "id": "M02_L4_C3",
              "start": 111.98,
              "end": 148.94,
              "scriptEn": "Can I colour it **purple**? Yes, OK.",
              "optionsVi": [
                "Tô màu tím (purple) cho hình số 3",
                "Tô màu hồng cho hình số 3",
                "Tô màu xanh dương cho hình số 3"
              ],
              "answerVi": "Tô màu tím (purple) cho hình số 3"
            },
            {
              "id": "M02_L4_C4",
              "start": 148.14,
              "end": 179.21,
              "scriptEn": "Colour it **yellow**. OK.",
              "optionsVi": [
                "Tô màu vàng (yellow) cho hình số 4",
                "Tô màu cam cho hình số 4",
                "Tô màu xanh dương cho hình số 4"
              ],
              "answerVi": "Tô màu vàng (yellow) cho hình số 4"
            },
            {
              "id": "M02_L4_C5",
              "start": 196.14,
              "end": 211.06,
              "scriptEn": "Can you colour it **pink**? OK.",
              "optionsVi": [
                "Tô màu hồng (pink) cho hình số 5",
                "Tô màu tím cho hình số 5",
                "Tô màu đỏ cho hình số 5"
              ],
              "answerVi": "Tô màu hồng (pink) cho hình số 5"
            }
          ],
          "questions": [
            {
              "id": "M02_L4_1",
              "type": "svg_colour",
              "audioSegment": {
                "start": 44.46,
                "end": 82.06
              },
              "prompt": "Câu 1: Tô màu quả bóng **số 1** trên tranh",
              "script": "Colour number 1 **blue**.",
              "answer": "blue"
            },
            {
              "id": "M02_L4_2",
              "type": "svg_colour",
              "audioSegment": {
                "start": 81.26,
                "end": 112.78
              },
              "prompt": "Câu 2: Tô màu quả bóng **số 2** trên tranh",
              "script": "Colour number 2 **orange**.",
              "answer": "orange"
            },
            {
              "id": "M02_L4_3",
              "type": "svg_colour",
              "audioSegment": {
                "start": 111.98,
                "end": 148.94
              },
              "prompt": "Câu 3: Tô màu quả bóng **số 3** trên tranh",
              "script": "Colour number 3 **purple**.",
              "answer": "purple"
            },
            {
              "id": "M02_L4_4",
              "type": "svg_colour",
              "audioSegment": {
                "start": 148.14,
                "end": 179.21
              },
              "prompt": "Câu 4: Tô màu quả bóng **số 4** trên tranh",
              "script": "Colour number 4 **yellow**.",
              "answer": "yellow"
            },
            {
              "id": "M02_L4_5",
              "type": "svg_colour",
              "audioSegment": {
                "start": 196.14,
                "end": 211.06
              },
              "prompt": "Câu 5: Tô màu quả bóng **số 5** trên tranh",
              "script": "Colour number 5 **pink**.",
              "answer": "pink"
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
              "id": "M02_RW1_1",
              "type": "tickcross",
              "image": "images/scenes/mock02_RW_p1_1.png",
              "prompt": "1. This is a skirt.",
              "answer": "cross"
            },
            {
              "id": "M02_RW1_2",
              "type": "tickcross",
              "image": "images/scenes/mock02_RW_p1_2.png",
              "prompt": "2. These are dolls.",
              "answer": "tick"
            },
            {
              "id": "M02_RW1_3",
              "type": "tickcross",
              "image": "images/scenes/mock02_RW_p1_3.png",
              "prompt": "3. This is a bus.",
              "answer": "tick"
            },
            {
              "id": "M02_RW1_4",
              "type": "tickcross",
              "image": "images/scenes/mock02_RW_p1_4.png",
              "prompt": "4. These are apples.",
              "answer": "cross"
            },
            {
              "id": "M02_RW1_5",
              "type": "tickcross",
              "image": "images/scenes/mock02_RW_p1_5.png",
              "prompt": "5. This is a foot.",
              "answer": "tick"
            }
          ]
        },
        {
          "part": 2,
          "title": "Part 2: Look and read. Write YES or NO",
          "instruction": "Bước 1: Đọc hiểu nghĩa tiếng Việt từng câu (ẩn tranh). Đạt ≥80% sẽ mở khóa Bước 2 để nhìn tranh chọn YES / NO!",
          "sceneImage": "images/scenes/mock02_RW_p2.png",
          "step1Title": "Bước 1 / 2: Hiểu nghĩa câu nhận định (chưa mở tranh)",
          "step2ButtonText": "Tiếp tục -> Mở khóa Bước 2: Nhìn tranh chọn YES/NO",
          "step1Prep": [
            {
              "id": "M02_RW2_P1",
              "promptEn": "The bird is sitting under the tree.",
              "audioEn": "The bird is sitting under the tree.",
              "optionsVi": [
                "Con chim đang ngồi dưới cái cây.",
                "Con chim đang bay.",
                "Con chim đang bơi."
              ],
              "answerVi": "Con chim đang ngồi dưới cái cây."
            },
            {
              "id": "M02_RW2_P2",
              "promptEn": "The young girl is playing on the sand.",
              "audioEn": "The young girl is playing on the sand.",
              "optionsVi": [
                "Bạn gái nhỏ đang chơi trên cát.",
                "Bạn gái đang ngủ.",
                "Bạn gái đang ăn kem."
              ],
              "answerVi": "Bạn gái nhỏ đang chơi trên cát."
            },
            {
              "id": "M02_RW2_P3",
              "promptEn": "There is some bread between the pineapple and the coconut.",
              "audioEn": "There is some bread between the pineapple and the coconut.",
              "optionsVi": [
                "Có bánh mì giữa quả dứa và quả dừa.",
                "Có táo trên bàn.",
                "Có cá dưới nước."
              ],
              "answerVi": "Có bánh mì giữa quả dứa và quả dừa."
            },
            {
              "id": "M02_RW2_P4",
              "promptEn": "The young girl's T-shirt is green and white.",
              "audioEn": "The young girl's T-shirt is green and white.",
              "optionsVi": [
                "Áo phông của bạn gái màu xanh lá và trắng.",
                "Áo màu đỏ.",
                "Áo màu vàng."
              ],
              "answerVi": "Áo phông của bạn gái màu xanh lá và trắng."
            },
            {
              "id": "M02_RW2_P5",
              "promptEn": "There are a lot of shells in the water.",
              "audioEn": "There are a lot of shells in the water.",
              "optionsVi": [
                "Có rất nhiều vỏ sò dưới nước.",
                "Có nhiều cá dưới nước.",
                "Có nhiều cây trên bãi biển."
              ],
              "answerVi": "Có rất nhiều vỏ sò dưới nước."
            }
          ],
          "questions": [
            {
              "id": "M02_RW2_1",
              "type": "yesno",
              "prompt": "1. The bird is sitting under the tree.",
              "answer": "no"
            },
            {
              "id": "M02_RW2_2",
              "type": "yesno",
              "prompt": "2. The young girl is playing on the sand.",
              "answer": "yes"
            },
            {
              "id": "M02_RW2_3",
              "type": "yesno",
              "prompt": "3. There is some bread between the pineapple and the coconut.",
              "answer": "yes"
            },
            {
              "id": "M02_RW2_4",
              "type": "yesno",
              "prompt": "4. The young girl's T-shirt is green and white.",
              "answer": "no"
            },
            {
              "id": "M02_RW2_5",
              "type": "yesno",
              "prompt": "5. There are a lot of shells in the water.",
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
              "id": "M02_RW3_1",
              "type": "input",
              "image": "images/scenes/mock02_RW_p3_1.png",
              "prompt": "1. (i, m, l, e)",
              "answer": "lime"
            },
            {
              "id": "M02_RW3_2",
              "type": "input",
              "image": "images/scenes/mock02_RW_p3_2.png",
              "prompt": "2. (n, i, o, n, o)",
              "answer": "onion"
            },
            {
              "id": "M02_RW3_3",
              "type": "input",
              "image": "images/scenes/mock02_RW_p3_3.png",
              "prompt": "3. (i, c, u, j, e)",
              "answer": "juice"
            },
            {
              "id": "M02_RW3_4",
              "type": "input",
              "image": "images/scenes/mock02_RW_p3_4.png",
              "prompt": "4. (o, a, r, n, g, e)",
              "answer": "orange"
            },
            {
              "id": "M02_RW3_5",
              "type": "input",
              "image": "images/scenes/mock02_RW_p3_5.png",
              "prompt": "5. (p, n, e, i, a, p, l, e, p)",
              "answer": "pineapple"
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
              "id": "M02_RW4_A1",
              "section": "1A",
              "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
              "promptEn": "green",
              "audioEn": "green",
              "optionsVi": [
                "màu xanh lá",
                "màu đỏ",
                "ngôi nhà"
              ],
              "answerVi": "màu xanh lá"
            },
            {
              "id": "M02_RW4_A2",
              "section": "1A",
              "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
              "promptEn": "garden",
              "audioEn": "garden",
              "optionsVi": [
                "khu vườn",
                "bức tranh",
                "cô gái"
              ],
              "answerVi": "khu vườn"
            },
            {
              "id": "M02_RW4_A3",
              "section": "1A",
              "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
              "promptEn": "house",
              "audioEn": "house",
              "optionsVi": [
                "ngôi nhà",
                "con nhện",
                "cái cây"
              ],
              "answerVi": "ngôi nhà"
            },
            {
              "id": "M02_RW4_A4",
              "section": "1A",
              "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
              "promptEn": "spiders",
              "audioEn": "spiders",
              "optionsVi": [
                "những con nhện",
                "bánh burger",
                "cô gái"
              ],
              "answerVi": "những con nhện"
            },
            {
              "id": "M02_RW4_A5",
              "section": "1A",
              "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
              "promptEn": "girls",
              "audioEn": "girls",
              "optionsVi": [
                "những bạn gái",
                "những cái cây",
                "khu vườn"
              ],
              "answerVi": "những bạn gái"
            },
            {
              "id": "M02_RW4_B1",
              "section": "1B",
              "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
              "promptEn": "Trees are very big. They are (1) ___ and brown.",
              "audioEn": "Trees are very big. They are and brown.",
              "optionsVi": [
                "Cây rất to. Chúng có màu xanh lá và nâu.",
                "Cây rất nhỏ.",
                "Cây có màu tím."
              ],
              "answerVi": "Cây rất to. Chúng có màu xanh lá và nâu."
            },
            {
              "id": "M02_RW4_B2",
              "section": "1B",
              "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
              "promptEn": "You find trees in a park or a (2) ___.",
              "audioEn": "You find trees in a park or a.",
              "optionsVi": [
                "Bạn thấy cây ở công viên hoặc khu vườn.",
                "Bạn thấy cây trong tủ lạnh.",
                "Bạn thấy cây trên giường."
              ],
              "answerVi": "Bạn thấy cây ở công viên hoặc khu vườn."
            },
            {
              "id": "M02_RW4_B3",
              "section": "1B",
              "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
              "promptEn": "You do not find them in a room in a (3) ___.",
              "audioEn": "You do not find them in a room in a.",
              "optionsVi": [
                "Bạn không thấy cây trong phòng ở trong một ngôi nhà.",
                "Bạn thấy cây ở biển.",
                "Bạn thấy cây ở trường."
              ],
              "answerVi": "Bạn không thấy cây trong phòng ở trong một ngôi nhà."
            },
            {
              "id": "M02_RW4_B4",
              "section": "1B",
              "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
              "promptEn": "Birds, small animals and (4) ___ live in them.",
              "audioEn": "Birds, small animals and live in them.",
              "optionsVi": [
                "Chim, động vật nhỏ và nhện sống trên cây.",
                "Cá và voi sống trên cây.",
                "Ô tô sống trên cây."
              ],
              "answerVi": "Chim, động vật nhỏ và nhện sống trên cây."
            },
            {
              "id": "M02_RW4_B5",
              "section": "1B",
              "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
              "promptEn": "Boys and (5) ___ like sitting under trees when it is hot.",
              "audioEn": "Boys and like sitting under trees when it is hot.",
              "optionsVi": [
                "Các bạn trai và bạn gái thích ngồi dưới gốc cây khi trời nóng.",
                "Bố mẹ thích ngủ trên cây.",
                "Mèo thích ăn bánh."
              ],
              "answerVi": "Các bạn trai và bạn gái thích ngồi dưới gốc cây khi trời nóng."
            }
          ],
          "wordBank": [
            {
              "word": "trees",
              "image": "images/vocab/wb_mock02_trees.png",
              "isExample": true
            },
            {
              "word": "girls",
              "image": "images/vocab/wb_mock02_girls.png"
            },
            {
              "word": "burger",
              "image": "images/vocab/wb_mock02_burger.png"
            },
            {
              "word": "spiders",
              "image": "images/vocab/wb_mock02_spiders.png"
            },
            {
              "word": "green",
              "image": "images/vocab/wb_mock02_green.png"
            },
            {
              "word": "picture",
              "image": "images/vocab/wb_mock02_picture.png"
            },
            {
              "word": "garden",
              "image": "images/vocab/wb_mock02_garden.png"
            },
            {
              "word": "house",
              "image": "images/vocab/wb_mock02_house.png"
            }
          ],
          "passage": "**(Ví dụ: Trees)** are very big. They are **(1) ___** and brown. You find trees in a park or a **(2) ___**. You do not find them in a room in a **(3) ___**. Birds, small animals and **(4) ___** live in them. Boys and **(5) ___** like sitting under trees when it is hot.",
          "questions": [
            {
              "id": "M02_RW4_1",
              "type": "input",
              "isWordBankInput": true,
              "prompt": "Chỗ trống (1)",
              "answer": "green"
            },
            {
              "id": "M02_RW4_2",
              "type": "input",
              "isWordBankInput": true,
              "prompt": "Chỗ trống (2)",
              "answer": "garden"
            },
            {
              "id": "M02_RW4_3",
              "type": "input",
              "isWordBankInput": true,
              "prompt": "Chỗ trống (3)",
              "answer": "house"
            },
            {
              "id": "M02_RW4_4",
              "type": "input",
              "isWordBankInput": true,
              "prompt": "Chỗ trống (4)",
              "answer": "spiders"
            },
            {
              "id": "M02_RW4_5",
              "type": "input",
              "isWordBankInput": true,
              "prompt": "Chỗ trống (5)",
              "answer": "girls"
            }
          ]
        },
        {
          "part": 5,
          "title": "Part 5: Look at the pictures and read the questions. Write one-word answers",
          "instruction": "Bước 1: Hiểu nghĩa các câu hỏi. Đạt ≥80% sẽ mở khóa Bước 2 để xem 3 tranh câu chuyện và trả lời 1 từ!",
          "storyImages": [
            "images/scenes/mock02_RW_p5_1.png",
            "images/scenes/mock02_RW_p5_2.png",
            "images/scenes/mock02_RW_p5_3.png"
          ],
          "step1Title": "Bước 1 / 2: Hiểu nghĩa câu hỏi trước khi xem tranh",
          "step1Prep": [
            {
              "id": "M02_RW5_P1",
              "promptEn": "Who is pointing at the watermelons?",
              "audioEn": "Who is pointing at the watermelons?",
              "optionsVi": [
                "Ai đang chỉ vào những quả dưa hấu?",
                "Ai đang ăn dưa hấu?",
                "Có mấy quả dưa hấu?"
              ],
              "answerVi": "Ai đang chỉ vào những quả dưa hấu?"
            },
            {
              "id": "M02_RW5_P2",
              "promptEn": "Who is wearing glasses?",
              "audioEn": "Who is wearing glasses?",
              "optionsVi": [
                "Ai đang đeo kính?",
                "Ai đang đội mũ?",
                "Ai đang ngủ?"
              ],
              "answerVi": "Ai đang đeo kính?"
            },
            {
              "id": "M02_RW5_P3",
              "promptEn": "What has the boy got in his hand?",
              "audioEn": "What has the boy got in his hand?",
              "optionsVi": [
                "Cậu bé đang cầm gì trên tay?",
                "Cậu bé đang mặc gì?",
                "Cậu bé đang đi đâu?"
              ],
              "answerVi": "Cậu bé đang cầm gì trên tay?"
            },
            {
              "id": "M02_RW5_P4",
              "promptEn": "What colour is the cat?",
              "audioEn": "What colour is the cat?",
              "optionsVi": [
                "Con mèo màu gì?",
                "Con mèo đang ở đâu?",
                "Con mèo đang làm gì?"
              ],
              "answerVi": "Con mèo màu gì?"
            },
            {
              "id": "M02_RW5_P5",
              "promptEn": "What are the birds eating?",
              "audioEn": "What are the birds eating?",
              "optionsVi": [
                "Những con chim đang ăn gì?",
                "Có mấy con chim?",
                "Con chim màu gì?"
              ],
              "answerVi": "Những con chim đang ăn gì?"
            }
          ],
          "questions": [
            {
              "id": "M02_RW5_1",
              "type": "input",
              "prompt": "1. Who is pointing at the watermelons? (Picture 1) → the _____",
              "answer": "woman",
              "altAnswers": [
                "mum"
              ]
            },
            {
              "id": "M02_RW5_2",
              "type": "input",
              "prompt": "2. Who is wearing glasses? (Picture 2) → the _____",
              "answer": "man",
              "altAnswers": []
            },
            {
              "id": "M02_RW5_3",
              "type": "input",
              "prompt": "3. What has the boy got in his hand? (Picture 2) → a _____",
              "answer": "watermelon",
              "altAnswers": [
                "banana"
              ]
            },
            {
              "id": "M02_RW5_4",
              "type": "input",
              "prompt": "4. What colour is the cat? (Picture 3) → _____ and white",
              "answer": "black",
              "altAnswers": []
            },
            {
              "id": "M02_RW5_5",
              "type": "input",
              "prompt": "5. What are the birds eating? (Picture 3) → an _____",
              "answer": "apple",
              "altAnswers": [
                "seeds"
              ]
            }
          ]
        }
      ]
    },
    "speaking": {
      "interactive": {
        "sceneImage": "images/scenes/mock02_S_scene.png",
        "hotspots": {
          "man": {
            "x": 26,
            "y": 46,
            "r": 12,
            "label": "the man"
          },
          "boy": {
            "x": 39,
            "y": 64,
            "r": 11,
            "label": "the boy"
          },
          "sheep": {
            "x": 56,
            "y": 72,
            "r": 11,
            "label": "the sheep"
          },
          "cow": {
            "x": 46,
            "y": 36,
            "r": 10,
            "label": "the cow"
          },
          "ducks": {
            "x": 73,
            "y": 52,
            "r": 10,
            "label": "the ducks"
          },
          "dog": {
            "x": 83,
            "y": 66,
            "r": 11,
            "label": "the dog"
          }
        },
        "pointHotspotKeys": [
          "sheep",
          "ducks"
        ],
        "dropZones": {
          "next_to_dog": {
            "x": 78,
            "y": 72,
            "r": 13,
            "label": "cạnh con chó"
          },
          "between_cow_sheep": {
            "x": 51,
            "y": 56,
            "r": 13,
            "label": "giữa bò và cừu"
          },
          "behind_boy": {
            "x": 34,
            "y": 64,
            "r": 12,
            "label": "phía sau cậu bé"
          }
        },
        "part1Cards": [
          {
            "id": "shell",
            "label": "shell",
            "image": "images/scenes/obj_mock02_shell.png"
          },
          {
            "id": "guitar",
            "label": "guitar",
            "image": "images/scenes/obj_mock02_guitar.png"
          },
          {
            "id": "motorbike",
            "label": "motorbike",
            "image": "images/scenes/obj_mock02_motorbike.png"
          },
          {
            "id": "orange",
            "label": "orange",
            "image": "images/scenes/obj_mock02_orange.png"
          },
          {
            "id": "duck",
            "label": "duck",
            "image": "images/scenes/obj_mock02_duck.png"
          },
          {
            "id": "bike",
            "label": "bike",
            "image": "images/scenes/obj_mock02_bike.png"
          },
          {
            "id": "fish",
            "label": "fish",
            "image": "images/scenes/obj_mock02_fish.png"
          },
          {
            "id": "book",
            "label": "book",
            "image": "images/scenes/obj_mock02_book.png"
          }
        ],
        "steps": [
          {
            "id": "SP_INTRO",
            "partLabel": "Mở đầu",
            "mode": "speak",
            "examinerEn": "Hello. My name's Jane. What's your name?",
            "questionVi": "Tên của con là gì?",
            "backupEn": "Is your name Alex?",
            "evalType": "open",
            "topic": "name",
            "sampleAnswer": "My name's Alex."
          },
          {
            "id": "SP_P1_INTRO",
            "partLabel": "Part 1: Làm quen tranh",
            "mode": "scene_intro",
            "highlightKey": "man",
            "examinerEn": "Look at this picture. There are some animals. The man is carrying some carrots. Here's the man.",
            "hintVi": "Đây là người đàn ông đang bê cà rốt."
          },
          {
            "id": "SP_P1_SHEEP",
            "partLabel": "Part 1: Chạm 1/2",
            "mode": "point_scene",
            "targetKey": "sheep",
            "examinerEn": "Where's the sheep?",
            "questionVi": "Con cừu ở đâu?",
            "backupEn": "Is this a sheep?",
            "hintVi": "Chạm vào con cừu trên tranh!"
          },
          {
            "id": "SP_P1_DUCKS",
            "partLabel": "Part 1: Chạm 2/2",
            "mode": "point_scene",
            "targetKey": "ducks",
            "examinerEn": "Where are the ducks?",
            "questionVi": "Những con vịt ở đâu?",
            "backupEn": "Are these ducks?",
            "hintVi": "Chạm vào những con vịt trên hồ!"
          },
          {
            "id": "SP_P1_SHELL",
            "partLabel": "Part 1: Thẻ 1/3 – Shell",
            "mode": "pick_and_place",
            "cardId": "shell",
            "dropZoneKey": "next_to_dog",
            "pickExaminerEn": "Which is the shell?",
            "pickHintVi": "Chọn thẻ vỏ sò (shell).",
            "placeExaminerEn": "Now you put the shell next to the dog.",
            "placeBackupEn": "Where's the dog? Next to the dog.",
            "placeHintVi": "Đặt vỏ sò cạnh con chó."
          },
          {
            "id": "SP_P1_GUITAR",
            "partLabel": "Part 1: Thẻ 2/3 – Guitar",
            "mode": "pick_and_place",
            "cardId": "guitar",
            "dropZoneKey": "between_cow_sheep",
            "pickExaminerEn": "Which is the guitar?",
            "pickHintVi": "Chọn thẻ đàn ghi-ta (guitar).",
            "placeExaminerEn": "Put the guitar between the cow and the sheep.",
            "placeBackupEn": "Between the cow and the sheep.",
            "placeHintVi": "Đặt đàn ghi-ta giữa con bò và con cừu."
          },
          {
            "id": "SP_P1_MOTO",
            "partLabel": "Part 1: Thẻ 3/3 – Motorbike",
            "mode": "pick_and_place",
            "cardId": "motorbike",
            "dropZoneKey": "behind_boy",
            "pickExaminerEn": "Which is the motorbike?",
            "pickHintVi": "Chọn thẻ xe máy (motorbike).",
            "placeExaminerEn": "Put the motorbike behind the young boy.",
            "placeBackupEn": "Behind the boy.",
            "placeHintVi": "Đặt xe máy phía sau cậu bé."
          },
          {
            "id": "SP_P2_COW",
            "partLabel": "Part 2: Cow",
            "mode": "scene_speak",
            "highlightKey": "cow",
            "examinerEn": "Now, what's this?",
            "questionVi": "Đây là con gì?",
            "backupEn": "Is it a cow?",
            "evalType": "fixed",
            "keywords": [
              "cow"
            ],
            "sampleAnswer": "It's a cow."
          },
          {
            "id": "SP_P2_DOG",
            "partLabel": "Part 2: Dog",
            "mode": "scene_speak",
            "highlightKey": "dog",
            "examinerEn": "Tell me about the dog.",
            "questionVi": "Hãy kể về con chó.",
            "backupEn": "What's it doing?",
            "evalType": "fixed",
            "keywords": [
              "dog",
              "sitting",
              "sleeping",
              "brown",
              "white"
            ],
            "sampleAnswer": "It's sitting by the fence."
          },
          {
            "id": "SP_P3_ORANGE",
            "partLabel": "Part 3: Orange",
            "mode": "card_speak",
            "cardImage": "images/scenes/obj_mock02_orange.png",
            "examinerEn": "What's this? Do you like oranges?",
            "questionVi": "Đây là quả gì? Con có thích cam không?",
            "backupEn": "Is it an orange?",
            "evalType": "fixed",
            "keywords": [
              "orange",
              "yes",
              "no"
            ],
            "sampleAnswer": "It's an orange. Yes, I do."
          },
          {
            "id": "SP_P3_BIKE",
            "partLabel": "Part 3: Bike",
            "mode": "card_speak",
            "cardImage": "images/scenes/obj_mock02_bike.png",
            "examinerEn": "What's this? Can you ride a bike?",
            "questionVi": "Đây là cái gì? Con biết đi xe đạp không?",
            "backupEn": "Is it a bike?",
            "evalType": "fixed",
            "keywords": [
              "bike",
              "bicycle",
              "yes",
              "no"
            ],
            "sampleAnswer": "It's a bike. Yes, I can."
          },
          {
            "id": "SP_P4_1",
            "partLabel": "Part 4: Personal",
            "mode": "speak",
            "examinerEn": "Now, how old are you? Do you like badminton or basketball?",
            "questionVi": "Con mấy tuổi? Con thích cầu lông hay bóng rổ?",
            "backupEn": "Are you nine?",
            "evalType": "open",
            "topic": "sport",
            "sampleAnswer": "I'm nine. I like badminton."
          },
          {
            "id": "SP_END",
            "partLabel": "Hoàn thành",
            "mode": "finish",
            "examinerEn": "OK. Thank you. Goodbye!",
            "hintVi": "Tuyệt vời! Con đã hoàn thành Mock Test 02!"
          }
        ]
      },
      "parts": [
        {
          "part": 1,
          "title": "Part 1: Farm Scene",
          "questions": [
            {
              "id": "M02_S1",
              "prompt": "Where's the sheep/ducks? Put shell/guitar/motorbike.",
              "sampleAnswer": "Here it is."
            }
          ]
        }
      ]
    }
  },
  {
    "id": "MOCK_03",
    "series": "Mock Tests & Final Test (Collins + PLUS)",
    "seriesKey": "mock",
    "name": "Mock Test 03 – Collins Pre A1 Starters (Test 3)",
    "subtitle": "Park Friends • May's Cousins • Bedroom Shells • A Doll • Hall Speaking",
    "badge": "⭐ Chuẩn MP3 gốc",
    "listening": {
      "parts": [
        {
          "part": 1,
          "title": "Part 1: Listen and draw lines",
          "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để nối tên 5 bạn nhỏ!",
          "audioUrl": "audio/mock03_L_p1.mp3",
          "sceneKey": "mock03_L_p1",
          "idPrefix": "M03_L1",
          "fallbackSpeech": "1. Sam. 2. Ann. 3. May. 4. Alex. 5. Mark.",
          "step1Clips": [
            {
              "id": "M03_L1_C1",
              "start": 57.76,
              "end": 75.97,
              "scriptEn": "And there's my friend **Sam**. He's **kicking the football**.",
              "optionsVi": [
                "Sam đang đá bóng",
                "Sam đang đi xe đạp",
                "Sam đang vẽ hoa"
              ],
              "answerVi": "Sam đang đá bóng"
            },
            {
              "id": "M03_L1_C2",
              "start": 75.17,
              "end": 94.06,
              "scriptEn": "One girl is **riding a bike**. That's my friend **Ann**.",
              "optionsVi": [
                "Ann đang đi xe/xe trượt",
                "Ann đang ăn dưa hấu",
                "Ann đang dắt chó"
              ],
              "answerVi": "Ann đang đi xe/xe trượt"
            },
            {
              "id": "M03_L1_C3",
              "start": 93.26,
              "end": 116.89,
              "scriptEn": "My sister **May** is **drawing the picture**.",
              "optionsVi": [
                "May đang ngồi bên hồ/vẽ",
                "May đang đá bóng",
                "May đang đọc sách"
              ],
              "answerVi": "May đang ngồi bên hồ/vẽ"
            },
            {
              "id": "M03_L1_C4",
              "start": 116.09,
              "end": 135.58,
              "scriptEn": "My brother **Alex** is in the photo too. He's **eating some watermelon**.",
              "optionsVi": [
                "Alex đang ngồi trên ghế dài",
                "Alex đang đá bóng",
                "Alex đang dắt chó"
              ],
              "answerVi": "Alex đang ngồi trên ghế dài"
            },
            {
              "id": "M03_L1_C5",
              "start": 134.78,
              "end": 160.13,
              "scriptEn": "Can you see my dad, **Mark**? Yes.",
              "optionsVi": [
                "Mark là người đàn ông đang dắt chó",
                "Mark đang đá bóng",
                "Mark đang đọc sách"
              ],
              "answerVi": "Mark là người đàn ông đang dắt chó"
            }
          ],
          "questions": [
            {
              "id": "M03_L1_1",
              "type": "svg_match",
              "audioSegment": {
                "start": 57.76,
                "end": 75.97
              },
              "prompt": "Câu 1: Nối tên cho điểm **số 1** trên tranh",
              "script": "**Sam** is kicking the football.",
              "answer": "Sam"
            },
            {
              "id": "M03_L1_2",
              "type": "svg_match",
              "audioSegment": {
                "start": 75.17,
                "end": 94.06
              },
              "prompt": "Câu 2: Nối tên cho điểm **số 2** trên tranh",
              "script": "**Ann** is riding.",
              "answer": "Ann"
            },
            {
              "id": "M03_L1_3",
              "type": "svg_match",
              "audioSegment": {
                "start": 93.26,
                "end": 116.89
              },
              "prompt": "Câu 3: Nối tên cho điểm **số 3** trên tranh",
              "script": "**May** is by the pond.",
              "answer": "May"
            },
            {
              "id": "M03_L1_4",
              "type": "svg_match",
              "audioSegment": {
                "start": 116.09,
                "end": 135.58
              },
              "prompt": "Câu 4: Nối tên cho điểm **số 4** trên tranh",
              "script": "**Alex** is on the bench.",
              "answer": "Alex"
            },
            {
              "id": "M03_L1_5",
              "type": "svg_match",
              "audioSegment": {
                "start": 134.78,
                "end": 160.13
              },
              "prompt": "Câu 5: Nối tên cho điểm **số 5** trên tranh",
              "script": "**Mark** is walking the dog.",
              "answer": "Mark"
            }
          ]
        },
        {
          "part": 2,
          "title": "Part 2: Listen and write a name or a number",
          "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để điền Tên hoặc Số!",
          "audioUrl": "audio/mock03_L_p2.mp3",
          "fallbackSpeech": "1. 8. 2. Kim (K-I-M). 3. 9. 4. 4. 5. Tom (T-O-M).",
          "step1Clips": [
            {
              "id": "M03_L2_C1",
              "start": 53.19,
              "end": 66.59,
              "scriptEn": "What's the boy's name? Nick. He's **eight**.",
              "optionsVi": [
                "Nick 8 tuổi",
                "Nick 7 tuổi",
                "Nick 9 tuổi"
              ],
              "answerVi": "Nick 8 tuổi"
            },
            {
              "id": "M03_L2_C2",
              "start": 65.79,
              "end": 113.9,
              "scriptEn": "What's her name? Her name's **Kim**. **K-I-M**.",
              "optionsVi": [
                "Tên bạn gái là Kim (K-I-M)",
                "Tên là May",
                "Tên là Anna"
              ],
              "answerVi": "Tên bạn gái là Kim (K-I-M)",
              "isNameSpelling": true,
              "spellWord": "Kim"
            },
            {
              "id": "M03_L2_C3",
              "start": 113.1,
              "end": 123.46,
              "scriptEn": "Is Kim eight years old? No, she's **nine**.",
              "optionsVi": [
                "Kim 9 tuổi",
                "Kim 8 tuổi",
                "Kim 7 tuổi"
              ],
              "answerVi": "Kim 9 tuổi"
            },
            {
              "id": "M03_L2_C4",
              "start": 122.66,
              "end": 158.71,
              "scriptEn": "How many eggs are there in the box? **Four**.",
              "optionsVi": [
                "Có 4 quả trứng trong hộp",
                "Có 3 quả trứng",
                "Có 6 quả trứng"
              ],
              "answerVi": "Có 4 quả trứng trong hộp"
            },
            {
              "id": "M03_L2_C5",
              "start": 157.91,
              "end": 193.14,
              "scriptEn": "What's Grandpa's name? His name's **Tom**. **T-O-M**.",
              "optionsVi": [
                "Ông tên là Tom (T-O-M)",
                "Ông tên là Sam",
                "Ông tên là Ben"
              ],
              "answerVi": "Ông tên là Tom (T-O-M)",
              "isNameSpelling": true,
              "spellWord": "Tom"
            }
          ],
          "questions": [
            {
              "id": "M03_L2_1",
              "type": "input",
              "audioSegment": {
                "start": 53.19,
                "end": 66.59
              },
              "prompt": "1. How **old** is Nick? _____",
              "script": "He's **eight (8)**.",
              "answer": "8",
              "altAnswers": [
                "eight"
              ]
            },
            {
              "id": "M03_L2_2",
              "type": "input",
              "audioSegment": {
                "start": 65.79,
                "end": 113.9
              },
              "prompt": "2. What's **Nick's cousin's name**? _____",
              "script": "Her name's **Kim** (**K-I-M**).",
              "answer": "Kim",
              "altAnswers": [
                "kim"
              ],
              "isNameSpelling": true,
              "spellWord": "Kim"
            },
            {
              "id": "M03_L2_3",
              "type": "input",
              "audioSegment": {
                "start": 113.1,
                "end": 123.46
              },
              "prompt": "3. How **old** is Nick's cousin? _____",
              "script": "She's **nine (9)**.",
              "answer": "9",
              "altAnswers": [
                "nine"
              ]
            },
            {
              "id": "M03_L2_4",
              "type": "input",
              "audioSegment": {
                "start": 122.66,
                "end": 158.71
              },
              "prompt": "4. How many **eggs** are in the box? _____",
              "script": "There are **four (4)** eggs.",
              "answer": "4",
              "altAnswers": [
                "four"
              ]
            },
            {
              "id": "M03_L2_5",
              "type": "input",
              "audioSegment": {
                "start": 157.91,
                "end": 193.14
              },
              "prompt": "5. What's **Grandpa's name**? _____",
              "script": "His name's **Tom** (**T-O-M**).",
              "answer": "Tom",
              "altAnswers": [
                "tom"
              ],
              "isNameSpelling": true,
              "spellWord": "Tom"
            }
          ]
        },
        {
          "part": 3,
          "title": "Part 3: Listen and tick (✓) the box",
          "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để chọn hình A, B hoặc C!",
          "audioUrl": "audio/mock03_L_p3.mp3",
          "fallbackSpeech": "1. Big house with green door. 2. Mum driving in car. 3. Boat with two men. 4. Green eyes. 5. Playing tennis.",
          "step1Clips": [
            {
              "id": "M03_L3_C1",
              "start": 51.82,
              "end": 88.37,
              "scriptEn": "It's **big**, three bedrooms, garden with two small trees, **green door**.",
              "optionsVi": [
                "Ngôi nhà lớn có cửa màu xanh lá",
                "Căn hộ chung cư",
                "Ngôi nhà nhỏ"
              ],
              "answerVi": "Ngôi nhà lớn có cửa màu xanh lá"
            },
            {
              "id": "M03_L3_C2",
              "start": 87.57,
              "end": 109.85,
              "scriptEn": "No, it's raining. **Her mum is driving her in the car**.",
              "optionsVi": [
                "Mẹ chở Sue đi học bằng ô tô",
                "Sue đi xe buýt",
                "Sue đi xe đạp"
              ],
              "answerVi": "Mẹ chở Sue đi học bằng ô tô"
            },
            {
              "id": "M03_L3_C3",
              "start": 109.05,
              "end": 140.46,
              "scriptEn": "I can see a **boat**. Is there a man in it? Yes, **there are two men in it**.",
              "optionsVi": [
                "Con thuyền có hai người đàn ông",
                "Con thuyền có một người",
                "Không có ai"
              ],
              "answerVi": "Con thuyền có hai người đàn ông"
            },
            {
              "id": "M03_L3_C4",
              "start": 139.66,
              "end": 173.69,
              "scriptEn": "What colour are Anne's eyes? **They're green**.",
              "optionsVi": [
                "Mắt của Anne màu xanh lá",
                "Mắt màu nâu",
                "Mắt màu xanh dương"
              ],
              "answerVi": "Mắt của Anne màu xanh lá"
            },
            {
              "id": "M03_L3_C5",
              "start": 172.89,
              "end": 196.6,
              "scriptEn": "Is he playing football today? No. **He's playing tennis today**.",
              "optionsVi": [
                "Mark đang chơi quần vợt",
                "Mark đang chơi bóng đá",
                "Mark đang chơi bóng rổ"
              ],
              "answerVi": "Mark đang chơi quần vợt"
            }
          ],
          "questions": [
            {
              "id": "M03_L3_1",
              "audioSegment": {
                "start": 51.82,
                "end": 88.37
              },
              "prompt": "1. Which is **Bill's house**?",
              "optionImages": [
                {
                  "letter": "A",
                  "src": "images/scenes/mock03_L_p3_q1_A.png"
                },
                {
                  "letter": "B",
                  "src": "images/scenes/mock03_L_p3_q1_B.png"
                },
                {
                  "letter": "C",
                  "src": "images/scenes/mock03_L_p3_q1_C.png"
                }
              ],
              "options": [
                "A",
                "B",
                "C"
              ],
              "answer": "B",
              "script": "Big house with a **green door**."
            },
            {
              "id": "M03_L3_2",
              "audioSegment": {
                "start": 87.57,
                "end": 109.85
              },
              "prompt": "2. How is **Sue** getting to school today?",
              "optionImages": [
                {
                  "letter": "A",
                  "src": "images/scenes/mock03_L_p3_q2_A.png"
                },
                {
                  "letter": "B",
                  "src": "images/scenes/mock03_L_p3_q2_B.png"
                },
                {
                  "letter": "C",
                  "src": "images/scenes/mock03_L_p3_q2_C.png"
                }
              ],
              "options": [
                "A",
                "B",
                "C"
              ],
              "answer": "A",
              "script": "Her mum is **driving her in the car**."
            },
            {
              "id": "M03_L3_3",
              "audioSegment": {
                "start": 109.05,
                "end": 140.46
              },
              "prompt": "3. What can **Ben** see?",
              "optionImages": [
                {
                  "letter": "A",
                  "src": "images/scenes/mock03_L_p3_q3_A.png"
                },
                {
                  "letter": "B",
                  "src": "images/scenes/mock03_L_p3_q3_B.png"
                },
                {
                  "letter": "C",
                  "src": "images/scenes/mock03_L_p3_q3_C.png"
                }
              ],
              "options": [
                "A",
                "B",
                "C"
              ],
              "answer": "A",
              "script": "A boat with **two men** in it."
            },
            {
              "id": "M03_L3_4",
              "audioSegment": {
                "start": 139.66,
                "end": 173.69
              },
              "prompt": "4. What **colour** are Anne's eyes?",
              "optionImages": [
                {
                  "letter": "A",
                  "src": "images/scenes/mock03_L_p3_q4_A.png"
                },
                {
                  "letter": "B",
                  "src": "images/scenes/mock03_L_p3_q4_B.png"
                },
                {
                  "letter": "C",
                  "src": "images/scenes/mock03_L_p3_q4_C.png"
                }
              ],
              "options": [
                "A",
                "B",
                "C"
              ],
              "answer": "C",
              "script": "They're **green**."
            },
            {
              "id": "M03_L3_5",
              "audioSegment": {
                "start": 172.89,
                "end": 196.6
              },
              "prompt": "5. What **sport** is Mark playing?",
              "optionImages": [
                {
                  "letter": "A",
                  "src": "images/scenes/mock03_L_p3_q5_A.png"
                },
                {
                  "letter": "B",
                  "src": "images/scenes/mock03_L_p3_q5_B.png"
                },
                {
                  "letter": "C",
                  "src": "images/scenes/mock03_L_p3_q5_C.png"
                }
              ],
              "options": [
                "A",
                "B",
                "C"
              ],
              "answer": "B",
              "script": "He's **playing tennis** today."
            }
          ]
        },
        {
          "part": 4,
          "title": "Part 4: Listen and colour",
          "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để tô màu!",
          "audioUrl": "audio/mock03_L_p4.mp3",
          "sceneKey": "mock03_L_p4",
          "idPrefix": "M03_L4",
          "fallbackSpeech": "1. Red. 2. Yellow. 3. Green. 4. Brown. 5. Purple.",
          "step1Clips": [
            {
              "id": "M03_L4_C1",
              "start": 45.4,
              "end": 68.09,
              "scriptEn": "Can you colour it **red**? Yes, OK.",
              "optionsVi": [
                "Tô màu đỏ (red) cho hình số 1",
                "Tô màu vàng cho hình số 1",
                "Tô màu xanh dương cho hình số 1"
              ],
              "answerVi": "Tô màu đỏ (red) cho hình số 1"
            },
            {
              "id": "M03_L4_C2",
              "start": 67.29,
              "end": 110.22,
              "scriptEn": "Can you colour it **yellow**? OK.",
              "optionsVi": [
                "Tô màu vàng (yellow) cho hình số 2",
                "Tô màu xanh lá cho hình số 2",
                "Tô màu tím cho hình số 2"
              ],
              "answerVi": "Tô màu vàng (yellow) cho hình số 2"
            },
            {
              "id": "M03_L4_C3",
              "start": 131.77,
              "end": 153.57,
              "scriptEn": "OK. Colour it **green**, please.",
              "optionsVi": [
                "Tô màu xanh lá (green) cho hình số 3",
                "Tô màu nâu cho hình số 3",
                "Tô màu đỏ cho hình số 3"
              ],
              "answerVi": "Tô màu xanh lá (green) cho hình số 3"
            },
            {
              "id": "M03_L4_C4",
              "start": 173.77,
              "end": 188.57,
              "scriptEn": "Can you colour it **brown**? OK.",
              "optionsVi": [
                "Tô màu nâu (brown) cho hình số 4",
                "Tô màu tím cho hình số 4",
                "Tô màu vàng cho hình số 4"
              ],
              "answerVi": "Tô màu nâu (brown) cho hình số 4"
            },
            {
              "id": "M03_L4_C5",
              "start": 206.62,
              "end": 232.0,
              "scriptEn": "Can you colour it **purple**? OK.",
              "optionsVi": [
                "Tô màu tím (purple) cho hình số 5",
                "Tô màu đỏ cho hình số 5",
                "Tô màu xanh lá cho hình số 5"
              ],
              "answerVi": "Tô màu tím (purple) cho hình số 5"
            }
          ],
          "questions": [
            {
              "id": "M03_L4_1",
              "type": "svg_colour",
              "audioSegment": {
                "start": 45.4,
                "end": 68.09
              },
              "prompt": "Câu 1: Tô màu chiếc tất **số 1** trên tranh",
              "script": "Colour number 1 **red**.",
              "answer": "red"
            },
            {
              "id": "M03_L4_2",
              "type": "svg_colour",
              "audioSegment": {
                "start": 67.29,
                "end": 110.22
              },
              "prompt": "Câu 2: Tô màu chiếc tất **số 2** trên tranh",
              "script": "Colour number 2 **yellow**.",
              "answer": "yellow"
            },
            {
              "id": "M03_L4_3",
              "type": "svg_colour",
              "audioSegment": {
                "start": 131.77,
                "end": 153.57
              },
              "prompt": "Câu 3: Tô màu chiếc tất **số 3** trên tranh",
              "script": "Colour number 3 **green**.",
              "answer": "green"
            },
            {
              "id": "M03_L4_4",
              "type": "svg_colour",
              "audioSegment": {
                "start": 173.77,
                "end": 188.57
              },
              "prompt": "Câu 4: Tô màu chiếc tất **số 4** trên tranh",
              "script": "Colour number 4 **brown**.",
              "answer": "brown"
            },
            {
              "id": "M03_L4_5",
              "type": "svg_colour",
              "audioSegment": {
                "start": 206.62,
                "end": 232.0
              },
              "prompt": "Câu 5: Tô màu chiếc tất **số 5** trên tranh",
              "script": "Colour number 5 **purple**.",
              "answer": "purple"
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
              "id": "M03_RW1_1",
              "type": "tickcross",
              "image": "images/scenes/mock03_RW_p1_1.png",
              "prompt": "1. This is a page.",
              "answer": "tick"
            },
            {
              "id": "M03_RW1_2",
              "type": "tickcross",
              "image": "images/scenes/mock03_RW_p1_2.png",
              "prompt": "2. This is a radio.",
              "answer": "tick"
            },
            {
              "id": "M03_RW1_3",
              "type": "tickcross",
              "image": "images/scenes/mock03_RW_p1_3.png",
              "prompt": "3. These are baths.",
              "answer": "cross"
            },
            {
              "id": "M03_RW1_4",
              "type": "tickcross",
              "image": "images/scenes/mock03_RW_p1_4.png",
              "prompt": "4. These are trains.",
              "answer": "tick"
            },
            {
              "id": "M03_RW1_5",
              "type": "tickcross",
              "image": "images/scenes/mock03_RW_p1_5.png",
              "prompt": "5. This is a beach.",
              "answer": "cross"
            }
          ]
        },
        {
          "part": 2,
          "title": "Part 2: Look and read. Write YES or NO",
          "instruction": "Bước 1: Đọc hiểu nghĩa tiếng Việt từng câu (ẩn tranh). Đạt ≥80% sẽ mở khóa Bước 2 để nhìn tranh chọn YES / NO!",
          "sceneImage": "images/scenes/mock03_RW_p2.png",
          "step1Title": "Bước 1 / 2: Hiểu nghĩa câu nhận định (chưa mở tranh)",
          "step2ButtonText": "Tiếp tục -> Mở khóa Bước 2: Nhìn tranh chọn YES/NO",
          "step1Prep": [
            {
              "id": "M03_RW2_P1",
              "promptEn": "The man is talking on the phone.",
              "audioEn": "The man is talking on the phone.",
              "optionsVi": [
                "Người đàn ông đang nói chuyện điện thoại.",
                "Người đàn ông đang ngủ.",
                "Người đàn ông đang đọc sách."
              ],
              "answerVi": "Người đàn ông đang nói chuyện điện thoại."
            },
            {
              "id": "M03_RW2_P2",
              "promptEn": "The shop door is closed.",
              "audioEn": "The shop door is closed.",
              "optionsVi": [
                "Cửa hàng đang đóng cửa.",
                "Cửa hàng đang mở cửa.",
                "Cửa sổ đang mở."
              ],
              "answerVi": "Cửa hàng đang đóng cửa."
            },
            {
              "id": "M03_RW2_P3",
              "promptEn": "There is some bread and fruit behind the woman with blonde hair.",
              "audioEn": "There is some bread and fruit behind the woman with blonde hair.",
              "optionsVi": [
                "Có bánh mì và trái cây phía sau người phụ nữ tóc vàng.",
                "Có cá trên bàn.",
                "Có mèo dưới ghế."
              ],
              "answerVi": "Có bánh mì và trái cây phía sau người phụ nữ tóc vàng."
            },
            {
              "id": "M03_RW2_P4",
              "promptEn": "The girl has got long brown hair.",
              "audioEn": "The girl has got long brown hair.",
              "optionsVi": [
                "Bạn gái có mái tóc nâu dài.",
                "Bạn gái tóc ngắn màu đen.",
                "Bạn gái đội mũ đỏ."
              ],
              "answerVi": "Bạn gái có mái tóc nâu dài."
            },
            {
              "id": "M03_RW2_P5",
              "promptEn": "The young boy is playing with his sock.",
              "audioEn": "The young boy is playing with his sock.",
              "optionsVi": [
                "Cậu bé đang chơi với chiếc tất của mình.",
                "Cậu bé đang chơi bóng.",
                "Cậu bé đang ăn kem."
              ],
              "answerVi": "Cậu bé đang chơi với chiếc tất của mình."
            }
          ],
          "questions": [
            {
              "id": "M03_RW2_1",
              "type": "yesno",
              "prompt": "1. The man is talking on the phone.",
              "answer": "yes"
            },
            {
              "id": "M03_RW2_2",
              "type": "yesno",
              "prompt": "2. The shop door is closed.",
              "answer": "no"
            },
            {
              "id": "M03_RW2_3",
              "type": "yesno",
              "prompt": "3. There is some bread and fruit behind the woman with blonde hair.",
              "answer": "yes"
            },
            {
              "id": "M03_RW2_4",
              "type": "yesno",
              "prompt": "4. The girl has got long brown hair.",
              "answer": "yes"
            },
            {
              "id": "M03_RW2_5",
              "type": "yesno",
              "prompt": "5. The young boy is playing with his sock.",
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
              "id": "M03_RW3_1",
              "type": "input",
              "image": "images/scenes/mock03_RW_p3_1.png",
              "prompt": "1. (e, d, k, s)",
              "answer": "desk"
            },
            {
              "id": "M03_RW3_2",
              "type": "input",
              "image": "images/scenes/mock03_RW_p3_2.png",
              "prompt": "2. (l, u, r, e, r)",
              "answer": "ruler"
            },
            {
              "id": "M03_RW3_3",
              "type": "input",
              "image": "images/scenes/mock03_RW_p3_3.png",
              "prompt": "3. (b, u, b, r, e, r)",
              "answer": "rubber"
            },
            {
              "id": "M03_RW3_4",
              "type": "input",
              "image": "images/scenes/mock03_RW_p3_4.png",
              "prompt": "4. (o, m, c, p, u, t, r, e)",
              "answer": "computer"
            },
            {
              "id": "M03_RW3_5",
              "type": "input",
              "image": "images/scenes/mock03_RW_p3_5.png",
              "prompt": "5. (u, p, b, o, a, r, c, d)",
              "answer": "cupboard"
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
              "id": "M03_RW4_A1",
              "section": "1A",
              "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
              "promptEn": "mouth",
              "audioEn": "mouth",
              "optionsVi": [
                "cái miệng",
                "cái tai",
                "đôi chân"
              ],
              "answerVi": "cái miệng"
            },
            {
              "id": "M03_RW4_A2",
              "section": "1A",
              "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
              "promptEn": "ball",
              "audioEn": "ball",
              "optionsVi": [
                "quả bóng",
                "cái giường",
                "nhà bếp"
              ],
              "answerVi": "quả bóng"
            },
            {
              "id": "M03_RW4_A3",
              "section": "1A",
              "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
              "promptEn": "legs",
              "audioEn": "legs",
              "optionsVi": [
                "đôi chân",
                "khuôn mặt",
                "trẻ em"
              ],
              "answerVi": "đôi chân"
            },
            {
              "id": "M03_RW4_A4",
              "section": "1A",
              "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
              "promptEn": "bedroom",
              "audioEn": "bedroom",
              "optionsVi": [
                "phòng ngủ",
                "nhà bếp",
                "phòng khách"
              ],
              "answerVi": "phòng ngủ"
            },
            {
              "id": "M03_RW4_A5",
              "section": "1A",
              "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
              "promptEn": "children",
              "audioEn": "children",
              "optionsVi": [
                "các bạn nhỏ",
                "quả bóng",
                "cái miệng"
              ],
              "answerVi": "các bạn nhỏ"
            },
            {
              "id": "M03_RW4_B1",
              "section": "1B",
              "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
              "promptEn": "This doll has got a face, two eyes, a nose and a (1) ___.",
              "audioEn": "This doll has got a face, two eyes, a nose and a.",
              "optionsVi": [
                "Con búp bê này có khuôn mặt, hai mắt, một mũi và một cái miệng.",
                "Con búp bê có đôi cánh.",
                "Con búp bê có bốn chân."
              ],
              "answerVi": "Con búp bê này có khuôn mặt, hai mắt, một mũi và một cái miệng."
            },
            {
              "id": "M03_RW4_B2",
              "section": "1B",
              "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
              "promptEn": "He has got two arms but he cannot throw a (2) ___.",
              "audioEn": "He has got two arms but he cannot throw a.",
              "optionsVi": [
                "Cậu ấy có hai tay nhưng không thể ném một quả bóng.",
                "Cậu ấy không có tay.",
                "Cậu ấy thích ăn táo."
              ],
              "answerVi": "Cậu ấy có hai tay nhưng không thể ném một quả bóng."
            },
            {
              "id": "M03_RW4_B3",
              "section": "1B",
              "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
              "promptEn": "He has got two (3) ___ but he cannot run or jump.",
              "audioEn": "He has got two but he cannot run or jump.",
              "optionsVi": [
                "Cậu ấy có hai chân nhưng không thể chạy hay nhảy.",
                "Cậu ấy có hai đầu.",
                "Cậu ấy biết bay."
              ],
              "answerVi": "Cậu ấy có hai chân nhưng không thể chạy hay nhảy."
            },
            {
              "id": "M03_RW4_B4",
              "section": "1B",
              "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
              "promptEn": "He lives in a (4) ___ in a house.",
              "audioEn": "He lives in a in a house.",
              "optionsVi": [
                "Cậu ấy sống trong một phòng ngủ trong ngôi nhà.",
                "Cậu ấy sống ngoài vườn.",
                "Cậu ấy sống dưới biển."
              ],
              "answerVi": "Cậu ấy sống trong một phòng ngủ trong ngôi nhà."
            },
            {
              "id": "M03_RW4_B5",
              "section": "1B",
              "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
              "promptEn": "Young (5) ___ play with him.",
              "audioEn": "Young play with him.",
              "optionsVi": [
                "Các bạn nhỏ chơi cùng với cậu ấy.",
                "Những chú chó chơi cùng.",
                "Những con chim bay đi."
              ],
              "answerVi": "Các bạn nhỏ chơi cùng với cậu ấy."
            }
          ],
          "wordBank": [
            {
              "word": "face",
              "image": "images/vocab/wb_mock03_face.png",
              "isExample": true
            },
            {
              "word": "mouth",
              "image": "images/vocab/wb_mock03_mouth.png"
            },
            {
              "word": "ear",
              "image": "images/vocab/wb_mock03_ear.png"
            },
            {
              "word": "children",
              "image": "images/vocab/wb_mock03_children.png"
            },
            {
              "word": "ball",
              "image": "images/vocab/wb_mock03_ball.png"
            },
            {
              "word": "bedroom",
              "image": "images/vocab/wb_mock03_bedroom.png"
            },
            {
              "word": "kitchen",
              "image": "images/vocab/wb_mock03_kitchen.png"
            },
            {
              "word": "legs",
              "image": "images/vocab/wb_mock03_legs.png"
            }
          ],
          "passage": "This doll has got a **(Ví dụ: face)**, two eyes, a nose and a **(1) ___**. He has got two arms but he cannot throw a **(2) ___**. He has got two **(3) ___** but he cannot run or jump. He lives in a **(4) ___** in a house. Young **(5) ___** play with him.",
          "questions": [
            {
              "id": "M03_RW4_1",
              "type": "input",
              "isWordBankInput": true,
              "prompt": "Chỗ trống (1)",
              "answer": "mouth"
            },
            {
              "id": "M03_RW4_2",
              "type": "input",
              "isWordBankInput": true,
              "prompt": "Chỗ trống (2)",
              "answer": "ball"
            },
            {
              "id": "M03_RW4_3",
              "type": "input",
              "isWordBankInput": true,
              "prompt": "Chỗ trống (3)",
              "answer": "legs"
            },
            {
              "id": "M03_RW4_4",
              "type": "input",
              "isWordBankInput": true,
              "prompt": "Chỗ trống (4)",
              "answer": "bedroom"
            },
            {
              "id": "M03_RW4_5",
              "type": "input",
              "isWordBankInput": true,
              "prompt": "Chỗ trống (5)",
              "answer": "children"
            }
          ]
        },
        {
          "part": 5,
          "title": "Part 5: Look at the pictures and read the questions. Write one-word answers",
          "instruction": "Bước 1: Hiểu nghĩa các câu hỏi. Đạt ≥80% sẽ mở khóa Bước 2 để xem 3 tranh câu chuyện và trả lời 1 từ!",
          "storyImages": [
            "images/scenes/mock03_RW_p5_1.png",
            "images/scenes/mock03_RW_p5_2.png",
            "images/scenes/mock03_RW_p5_3.png"
          ],
          "step1Title": "Bước 1 / 2: Hiểu nghĩa câu hỏi trước khi xem tranh",
          "step1Prep": [
            {
              "id": "M03_RW5_P1",
              "promptEn": "How many people are in the car?",
              "audioEn": "How many people are in the car?",
              "optionsVi": [
                "Có bao nhiêu người trong xe ô tô?",
                "Ai đang lái xe?",
                "Xe ô tô màu gì?"
              ],
              "answerVi": "Có bao nhiêu người trong xe ô tô?"
            },
            {
              "id": "M03_RW5_P2",
              "promptEn": "What is Mum doing?",
              "audioEn": "What is Mum doing?",
              "optionsVi": [
                "Mẹ đang làm gì?",
                "Bố đang làm gì?",
                "Cậu bé đang làm gì?"
              ],
              "answerVi": "Mẹ đang làm gì?"
            },
            {
              "id": "M03_RW5_P3",
              "promptEn": "What is the boy looking at?",
              "audioEn": "What is the boy looking at?",
              "optionsVi": [
                "Cậu bé đang nhìn vào cái gì?",
                "Con chim ở đâu?",
                "Mẹ đang chỉ gì?"
              ],
              "answerVi": "Cậu bé đang nhìn vào cái gì?"
            },
            {
              "id": "M03_RW5_P4",
              "promptEn": "What has the bird got?",
              "audioEn": "What has the bird got?",
              "optionsVi": [
                "Con chim đang ngậm cái gì?",
                "Con chim màu gì?",
                "Có mấy con chim?"
              ],
              "answerVi": "Con chim đang ngậm cái gì?"
            },
            {
              "id": "M03_RW5_P5",
              "promptEn": "Who is pointing at the bird?",
              "audioEn": "Who is pointing at the bird?",
              "optionsVi": [
                "Ai đang chỉ vào con chim?",
                "Ai đang cười?",
                "Ai đang lái xe?"
              ],
              "answerVi": "Ai đang chỉ vào con chim?"
            }
          ],
          "questions": [
            {
              "id": "M03_RW5_1",
              "type": "input",
              "prompt": "1. How many people are in the car? (Picture 1) → _____",
              "answer": "4",
              "altAnswers": [
                "four"
              ]
            },
            {
              "id": "M03_RW5_2",
              "type": "input",
              "prompt": "2. What is Mum doing? (Picture 2) → _____",
              "answer": "pointing",
              "altAnswers": []
            },
            {
              "id": "M03_RW5_3",
              "type": "input",
              "prompt": "3. What is the boy looking at? (Picture 2) → a _____",
              "answer": "bird",
              "altAnswers": [
                "spider"
              ]
            },
            {
              "id": "M03_RW5_4",
              "type": "input",
              "prompt": "4. What has the bird got? (Picture 3) → a _____",
              "answer": "flower",
              "altAnswers": [
                "fish"
              ]
            },
            {
              "id": "M03_RW5_5",
              "type": "input",
              "prompt": "5. Who is pointing at the bird? (Picture 3) → the _____",
              "answer": "boy",
              "altAnswers": [
                "girl"
              ]
            }
          ]
        }
      ]
    },
    "speaking": {
      "interactive": {
        "sceneImage": "images/scenes/mock03_S_scene.png",
        "hotspots": {
          "dog": {
            "x": 46,
            "y": 69,
            "r": 11,
            "label": "the dog"
          },
          "hat": {
            "x": 47,
            "y": 36,
            "r": 8,
            "label": "the hat"
          },
          "flowers": {
            "x": 82,
            "y": 46,
            "r": 10,
            "label": "the flowers"
          },
          "mirror": {
            "x": 84,
            "y": 24,
            "r": 11,
            "label": "the mirror"
          },
          "table": {
            "x": 83,
            "y": 70,
            "r": 12,
            "label": "the table"
          }
        },
        "pointHotspotKeys": [
          "hat",
          "flowers"
        ],
        "dropZones": {
          "next_to_flowers": {
            "x": 74,
            "y": 52,
            "r": 12,
            "label": "cạnh bình hoa"
          },
          "between_hat_jacket": {
            "x": 50,
            "y": 38,
            "r": 12,
            "label": "giữa mũ và áo khoác"
          },
          "on_table": {
            "x": 75,
            "y": 58,
            "r": 12,
            "label": "trên bàn"
          }
        },
        "part1Cards": [
          {
            "id": "onion",
            "label": "onion",
            "image": "images/scenes/obj_mock03_onion.png"
          },
          {
            "id": "bus",
            "label": "bus",
            "image": "images/scenes/obj_mock03_bus.png"
          },
          {
            "id": "photo",
            "label": "photo",
            "image": "images/scenes/obj_mock03_photo.png"
          },
          {
            "id": "apple",
            "label": "apple",
            "image": "images/scenes/obj_mock03_apple.png"
          },
          {
            "id": "elephant",
            "label": "elephant",
            "image": "images/scenes/obj_mock03_elephant.png"
          },
          {
            "id": "guitar",
            "label": "guitar",
            "image": "images/scenes/obj_mock03_guitar.png"
          },
          {
            "id": "frog",
            "label": "frog",
            "image": "images/scenes/obj_mock03_frog.png"
          },
          {
            "id": "watch",
            "label": "watch",
            "image": "images/scenes/obj_mock03_watch.png"
          }
        ],
        "steps": [
          {
            "id": "SP_INTRO",
            "partLabel": "Mở đầu",
            "mode": "speak",
            "examinerEn": "Hello. My name's Jane. What's your name?",
            "questionVi": "Tên của con là gì?",
            "backupEn": "Is your name May?",
            "evalType": "open",
            "topic": "name",
            "sampleAnswer": "My name's May."
          },
          {
            "id": "SP_P1_INTRO",
            "partLabel": "Part 1: Làm quen tranh",
            "mode": "scene_intro",
            "highlightKey": "dog",
            "examinerEn": "Look at this picture. This is a hall in a house. The door of the kitchen is open. Here's the dog.",
            "hintVi": "Đây là con chó ở hành lang."
          },
          {
            "id": "SP_P1_HAT",
            "partLabel": "Part 1: Chạm 1/2",
            "mode": "point_scene",
            "targetKey": "hat",
            "examinerEn": "Where's the hat?",
            "questionVi": "Cái mũ ở đâu?",
            "backupEn": "Is this a hat?",
            "hintVi": "Chạm vào cái mũ treo trên tường!"
          },
          {
            "id": "SP_P1_FLOWERS",
            "partLabel": "Part 1: Chạm 2/2",
            "mode": "point_scene",
            "targetKey": "flowers",
            "examinerEn": "Where are the flowers?",
            "questionVi": "Những bông hoa ở đâu?",
            "backupEn": "Are these flowers?",
            "hintVi": "Chạm vào bình hoa trên bàn!"
          },
          {
            "id": "SP_P1_ONION",
            "partLabel": "Part 1: Thẻ 1/3 – Onion",
            "mode": "pick_and_place",
            "cardId": "onion",
            "dropZoneKey": "next_to_flowers",
            "pickExaminerEn": "Which is the onion?",
            "pickHintVi": "Chọn thẻ củ hành (onion).",
            "placeExaminerEn": "Now you put the onion next to the flowers.",
            "placeBackupEn": "Next to the flowers.",
            "placeHintVi": "Đặt củ hành cạnh bình hoa."
          },
          {
            "id": "SP_P1_BUS",
            "partLabel": "Part 1: Thẻ 2/3 – Bus",
            "mode": "pick_and_place",
            "cardId": "bus",
            "dropZoneKey": "between_hat_jacket",
            "pickExaminerEn": "Which is the bus?",
            "pickHintVi": "Chọn thẻ xe buýt (bus).",
            "placeExaminerEn": "Put the bus between the hat and the jacket.",
            "placeBackupEn": "Between the hat and the jacket.",
            "placeHintVi": "Đặt xe buýt ở móc treo cạnh mũ."
          },
          {
            "id": "SP_P1_PHOTO",
            "partLabel": "Part 1: Thẻ 3/3 – Photo",
            "mode": "pick_and_place",
            "cardId": "photo",
            "dropZoneKey": "on_table",
            "pickExaminerEn": "Which is the photo?",
            "pickHintVi": "Chọn thẻ bức ảnh (photo).",
            "placeExaminerEn": "Put the photo on the table.",
            "placeBackupEn": "On the table.",
            "placeHintVi": "Đặt bức ảnh lên mặt bàn."
          },
          {
            "id": "SP_P2_DOG",
            "partLabel": "Part 2: Dog",
            "mode": "scene_speak",
            "highlightKey": "dog",
            "examinerEn": "What's the dog doing?",
            "questionVi": "Con chó đang làm gì?",
            "backupEn": "Is it sitting?",
            "evalType": "fixed",
            "keywords": [
              "sitting",
              "sleeping",
              "looking"
            ],
            "sampleAnswer": "It's sitting on the rug."
          },
          {
            "id": "SP_P3_APPLE",
            "partLabel": "Part 3: Apple",
            "mode": "card_speak",
            "cardImage": "images/scenes/obj_mock03_apple.png",
            "examinerEn": "What's this? Do you eat apples?",
            "questionVi": "Đây là quả gì? Con có ăn táo không?",
            "backupEn": "Is it an apple?",
            "evalType": "fixed",
            "keywords": [
              "apple",
              "yes",
              "no"
            ],
            "sampleAnswer": "It's an apple. Yes, I do."
          },
          {
            "id": "SP_P4_1",
            "partLabel": "Part 4: Personal",
            "mode": "speak",
            "examinerEn": "Can you play tennis? How do you go to school?",
            "questionVi": "Con biết chơi tennis không? Con đi học bằng gì?",
            "backupEn": "Do you go by bus or car?",
            "evalType": "open",
            "topic": "transport",
            "sampleAnswer": "Yes, I can. I go to school by bus."
          },
          {
            "id": "SP_END",
            "partLabel": "Hoàn thành",
            "mode": "finish",
            "examinerEn": "OK. Thank you. Goodbye!",
            "hintVi": "Tuyệt vời! Con đã hoàn thành Mock Test 03!"
          }
        ]
      },
      "parts": [
        {
          "part": 1,
          "title": "Part 1: Hall Scene",
          "questions": [
            {
              "id": "M03_S1",
              "prompt": "Where's the hat/flowers? Put onion/bus/photo.",
              "sampleAnswer": "Here it is."
            }
          ]
        }
      ]
    }
  },
  {
    "id": "MOCK_04",
    "series": "Mock Tests & Final Test (Collins + PLUS)",
    "seriesKey": "mock",
    "name": "Mock Test 04 – Practice Tests PLUS (Test 1)",
    "subtitle": "Beach & Friends • Lucy's Dolls • Living Room Frogs • Monkeys • Street Speaking",
    "badge": "⭐ Chuẩn MP3 gốc",
    "listening": {
      "parts": [
        {
          "part": 1,
          "title": "Part 1: Listen and draw lines",
          "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để nối tên 5 bạn nhỏ!",
          "audioUrl": "audio/mock04_L_full.mp3",
          "sceneKey": "mock04_L_p1",
          "idPrefix": "M04_L1",
          "fallbackSpeech": "1. Lucy. 2. Sam. 3. Eva. 4. Hugo. 5. Sue.",
          "step1Clips": [
            {
              "id": "M04_L1_C1",
              "start": 46.49,
              "end": 62.29,
              "scriptEn": "**Lucy** is here, she's **sleeping on the sofa**.",
              "optionsVi": [
                "Lucy là bạn gái ở trên bãi biển (số 1)",
                "Lucy đang bơi",
                "Lucy đang xây lâu đài"
              ],
              "answerVi": "Lucy là bạn gái ở trên bãi biển (số 1)"
            },
            {
              "id": "M04_L1_C2",
              "start": 67.81,
              "end": 79.61,
              "scriptEn": "Is your friend **Sam** there? Yes, he's **watching television**.",
              "optionsVi": [
                "Sam là người ngồi ghế bãi biển (số 2)",
                "Sam đang thả diều",
                "Sam đang chụp ảnh"
              ],
              "answerVi": "Sam là người ngồi ghế bãi biển (số 2)"
            },
            {
              "id": "M04_L1_C3",
              "start": 85.16,
              "end": 100.41,
              "scriptEn": "And **Eva** is here. She's **reading a book**.",
              "optionsVi": [
                "Eva là người cầm máy ảnh (số 3)",
                "Eva đang bơi",
                "Eva đang chạy"
              ],
              "answerVi": "Eva là người cầm máy ảnh (số 3)"
            },
            {
              "id": "M04_L1_C4",
              "start": 101.95,
              "end": 122.36,
              "scriptEn": "And my new friend **Hugo** is here. He's **looking out of the window**.",
              "optionsVi": [
                "Hugo là cậu bé xây lâu đài cát (số 4)",
                "Hugo đang bơi",
                "Hugo đang ngủ"
              ],
              "answerVi": "Hugo là cậu bé xây lâu đài cát (số 4)"
            },
            {
              "id": "M04_L1_C5",
              "start": 122.56,
              "end": 133.36,
              "scriptEn": "Is **Sue** there? Yes, **Sue** is **playing with the cat**.",
              "optionsVi": [
                "Sue là bạn đang bơi dưới biển (số 5)",
                "Sue đang đọc sách",
                "Sue đang thả diều"
              ],
              "answerVi": "Sue là bạn đang bơi dưới biển (số 5)"
            }
          ],
          "questions": [
            {
              "id": "M04_L1_1",
              "type": "svg_match",
              "audioSegment": {
                "start": 46.49,
                "end": 62.29
              },
              "prompt": "Câu 1: Nối tên cho điểm **số 1** trên tranh",
              "script": "**Lucy** is in the picture.",
              "answer": "Lucy"
            },
            {
              "id": "M04_L1_2",
              "type": "svg_match",
              "audioSegment": {
                "start": 67.81,
                "end": 79.61
              },
              "prompt": "Câu 2: Nối tên cho điểm **số 2** trên tranh",
              "script": "**Sam** is in the picture.",
              "answer": "Sam"
            },
            {
              "id": "M04_L1_3",
              "type": "svg_match",
              "audioSegment": {
                "start": 85.16,
                "end": 100.41
              },
              "prompt": "Câu 3: Nối tên cho điểm **số 3** trên tranh",
              "script": "**Eva** is in the picture.",
              "answer": "Eva"
            },
            {
              "id": "M04_L1_4",
              "type": "svg_match",
              "audioSegment": {
                "start": 101.95,
                "end": 122.36
              },
              "prompt": "Câu 4: Nối tên cho điểm **số 4** trên tranh",
              "script": "**Hugo** is in the picture.",
              "answer": "Hugo"
            },
            {
              "id": "M04_L1_5",
              "type": "svg_match",
              "audioSegment": {
                "start": 122.56,
                "end": 133.36
              },
              "prompt": "Câu 5: Nối tên cho điểm **số 5** trên tranh",
              "script": "**Sue** is in the picture.",
              "answer": "Sue"
            }
          ]
        },
        {
          "part": 2,
          "title": "Part 2: Listen and write a name or a number",
          "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để điền Tên hoặc Số!",
          "audioUrl": "audio/mock04_L_full.mp3",
          "fallbackSpeech": "1. 13. 2. Blue (B-L-U-E). 3. 2. 4. Town (T-O-W-N). 5. 19.",
          "step1Clips": [
            {
              "id": "M04_L2_C1",
              "start": 297.7,
              "end": 316.34,
              "scriptEn": "She's got a lot of dolls! Yes, she's got **thirteen**.",
              "optionsVi": [
                "Lucy có 13 con búp bê",
                "Có 3 con búp bê",
                "Có 6 con búp bê"
              ],
              "answerVi": "Lucy có 13 con búp bê"
            },
            {
              "id": "M04_L2_C2",
              "start": 330.42,
              "end": 342.22,
              "scriptEn": "His name's **Blue**. **B-L-U-E**.",
              "optionsVi": [
                "Con chó tên là Blue (B-L-U-E)",
                "Tên là Lucy",
                "Tên là Town"
              ],
              "answerVi": "Con chó tên là Blue (B-L-U-E)",
              "isNameSpelling": true,
              "spellWord": "Blue"
            },
            {
              "id": "M04_L2_C3",
              "start": 357.35,
              "end": 364.15,
              "scriptEn": "Which class is she in? She's in class **two**.",
              "optionsVi": [
                "Lucy học lớp 2",
                "Lucy học lớp 6",
                "Lucy học lớp 13"
              ],
              "answerVi": "Lucy học lớp 2"
            },
            {
              "id": "M04_L2_C4",
              "start": 379.48,
              "end": 389.28,
              "scriptEn": "She goes to **Town** School. **T-O-W-N**.",
              "optionsVi": [
                "Trường tên là Town (T-O-W-N)",
                "Trường tên là Park",
                "Trường tên là New"
              ],
              "answerVi": "Trường tên là Town (T-O-W-N)",
              "isNameSpelling": true,
              "spellWord": "Town"
            },
            {
              "id": "M04_L2_C5",
              "start": 405.19,
              "end": 413.99,
              "scriptEn": "How many children are in her class? **Nineteen**.",
              "optionsVi": [
                "Có 19 bạn trong lớp",
                "Có 9 bạn trong lớp",
                "Có 13 bạn trong lớp"
              ],
              "answerVi": "Có 19 bạn trong lớp"
            }
          ],
          "questions": [
            {
              "id": "M04_L2_1",
              "type": "input",
              "audioSegment": {
                "start": 297.7,
                "end": 316.34
              },
              "prompt": "1. How many **dolls** has Lucy got? _____",
              "script": "She's got **13** dolls.",
              "answer": "13",
              "altAnswers": [
                "thirteen"
              ]
            },
            {
              "id": "M04_L2_2",
              "type": "input",
              "audioSegment": {
                "start": 330.42,
                "end": 342.22
              },
              "prompt": "2. What's the **dog's name**? _____",
              "script": "His name's **Blue** (**B-L-U-E**).",
              "answer": "Blue",
              "altAnswers": [
                "blue"
              ],
              "isNameSpelling": true,
              "spellWord": "Blue"
            },
            {
              "id": "M04_L2_3",
              "type": "input",
              "audioSegment": {
                "start": 357.35,
                "end": 364.15
              },
              "prompt": "3. Which **class** is Lucy in? _____",
              "script": "Class **two (2)**.",
              "answer": "2",
              "altAnswers": [
                "two"
              ]
            },
            {
              "id": "M04_L2_4",
              "type": "input",
              "audioSegment": {
                "start": 379.48,
                "end": 389.28
              },
              "prompt": "4. What's the **name** of Lucy's school? _____ School",
              "script": "**Town** School (**T-O-W-N**).",
              "answer": "Town",
              "altAnswers": [
                "town"
              ],
              "isNameSpelling": true,
              "spellWord": "Town"
            },
            {
              "id": "M04_L2_5",
              "type": "input",
              "audioSegment": {
                "start": 405.19,
                "end": 413.99
              },
              "prompt": "5. How many **children** are in Lucy's class? _____",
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
          "audioUrl": "audio/mock04_L_full.mp3",
          "fallbackSpeech": "1. Blue T-shirt & red trousers. 2. Pineapple juice. 3. Reading. 4. In the garden. 5. In the bath.",
          "step1Clips": [
            {
              "id": "M04_L3_C1",
              "start": 605.04,
              "end": 624.31,
              "scriptEn": "He's wearing a **blue T-shirt** and **red trousers**.",
              "optionsVi": [
                "Tom mặc áo phông xanh dương và quần đỏ",
                "Tom mặc áo xanh lá",
                "Tom mặc áo đỏ"
              ],
              "answerVi": "Tom mặc áo phông xanh dương và quần đỏ"
            },
            {
              "id": "M04_L3_C2",
              "start": 629.93,
              "end": 652.32,
              "scriptEn": "My favourite is **pineapple juice**.",
              "optionsVi": [
                "Jill thích nước ép dứa",
                "Jill thích nước cam",
                "Jill thích nước nho"
              ],
              "answerVi": "Jill thích nước ép dứa"
            },
            {
              "id": "M04_L3_C3",
              "start": 651.52,
              "end": 671.34,
              "scriptEn": "Is he riding a bike? No. **He's reading now**.",
              "optionsVi": [
                "Mark đang đọc sách",
                "Mark đang đi xe đạp",
                "Mark đang đá bóng"
              ],
              "answerVi": "Mark đang đọc sách"
            },
            {
              "id": "M04_L3_C4",
              "start": 670.54,
              "end": 698.35,
              "scriptEn": "It's not in the sitting room. Look! **It's in the garden**.",
              "optionsVi": [
                "Con nhện ở ngoài vườn",
                "Con nhện trong bếp",
                "Con nhện trong phòng khách"
              ],
              "answerVi": "Con nhện ở ngoài vườn"
            },
            {
              "id": "M04_L3_C5",
              "start": 697.55,
              "end": 725.3,
              "scriptEn": "I can see it now. **It's swimming in the bath**!",
              "optionsVi": [
                "Con vịt đang bơi trong bồn tắm",
                "Con vịt ở trong bếp",
                "Con vịt ở phòng ngủ"
              ],
              "answerVi": "Con vịt đang bơi trong bồn tắm"
            }
          ],
          "questions": [
            {
              "id": "M04_L3_1",
              "audioSegment": {
                "start": 605.04,
                "end": 624.31
              },
              "prompt": "1. Which boy is **Tom**?",
              "optionImages": [
                {
                  "letter": "A",
                  "src": "images/scenes/mock04_L_p3_q1_A.png"
                },
                {
                  "letter": "B",
                  "src": "images/scenes/mock04_L_p3_q1_B.png"
                },
                {
                  "letter": "C",
                  "src": "images/scenes/mock04_L_p3_q1_C.png"
                }
              ],
              "options": [
                "A",
                "B",
                "C"
              ],
              "answer": "B",
              "script": "**Blue T-shirt** and **red trousers**."
            },
            {
              "id": "M04_L3_2",
              "audioSegment": {
                "start": 629.93,
                "end": 652.32
              },
              "prompt": "2. Which is **Jill's favourite drink**?",
              "optionImages": [
                {
                  "letter": "A",
                  "src": "images/scenes/mock04_L_p3_q2_A.png"
                },
                {
                  "letter": "B",
                  "src": "images/scenes/mock04_L_p3_q2_B.png"
                },
                {
                  "letter": "C",
                  "src": "images/scenes/mock04_L_p3_q2_C.png"
                }
              ],
              "options": [
                "A",
                "B",
                "C"
              ],
              "answer": "C",
              "script": "**Pineapple juice**."
            },
            {
              "id": "M04_L3_3",
              "audioSegment": {
                "start": 651.52,
                "end": 671.34
              },
              "prompt": "3. What's **Mark** doing?",
              "optionImages": [
                {
                  "letter": "A",
                  "src": "images/scenes/mock04_L_p3_q3_A.png"
                },
                {
                  "letter": "B",
                  "src": "images/scenes/mock04_L_p3_q3_B.png"
                },
                {
                  "letter": "C",
                  "src": "images/scenes/mock04_L_p3_q3_C.png"
                }
              ],
              "options": [
                "A",
                "B",
                "C"
              ],
              "answer": "C",
              "script": "He's **reading** now."
            },
            {
              "id": "M04_L3_4",
              "audioSegment": {
                "start": 670.54,
                "end": 698.35
              },
              "prompt": "4. Where's the **spider**?",
              "optionImages": [
                {
                  "letter": "A",
                  "src": "images/scenes/mock04_L_p3_q4_A.png"
                },
                {
                  "letter": "B",
                  "src": "images/scenes/mock04_L_p3_q4_B.png"
                },
                {
                  "letter": "C",
                  "src": "images/scenes/mock04_L_p3_q4_C.png"
                }
              ],
              "options": [
                "A",
                "B",
                "C"
              ],
              "answer": "A",
              "script": "It's in the **garden**."
            },
            {
              "id": "M04_L3_5",
              "audioSegment": {
                "start": 697.55,
                "end": 725.3
              },
              "prompt": "5. Where's the **baby's duck**?",
              "optionImages": [
                {
                  "letter": "A",
                  "src": "images/scenes/mock04_L_p3_q5_A.png"
                },
                {
                  "letter": "B",
                  "src": "images/scenes/mock04_L_p3_q5_B.png"
                },
                {
                  "letter": "C",
                  "src": "images/scenes/mock04_L_p3_q5_C.png"
                }
              ],
              "options": [
                "A",
                "B",
                "C"
              ],
              "answer": "C",
              "script": "Swimming in the **bath**."
            }
          ]
        },
        {
          "part": 4,
          "title": "Part 4: Listen and colour",
          "instruction": "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để tô màu!",
          "audioUrl": "audio/mock04_L_full.mp3",
          "sceneKey": "mock04_L_p4",
          "idPrefix": "M04_L4",
          "fallbackSpeech": "1. Blue. 2. Purple. 3. Green. 4. Orange. 5. Red.",
          "step1Clips": [
            {
              "id": "M04_L4_C1",
              "start": 899.69,
              "end": 915.49,
              "scriptEn": "Colour it **blue**, please.",
              "optionsVi": [
                "Tô màu xanh dương (blue) cho hình số 1",
                "Tô màu tím cho hình số 1",
                "Tô màu vàng cho hình số 1"
              ],
              "answerVi": "Tô màu xanh dương (blue) cho hình số 1"
            },
            {
              "id": "M04_L4_C2",
              "start": 931.54,
              "end": 946.34,
              "scriptEn": "OK. Colour it **purple**.",
              "optionsVi": [
                "Tô màu tím (purple) cho hình số 2",
                "Tô màu xanh lá cho hình số 2",
                "Tô màu đỏ cho hình số 2"
              ],
              "answerVi": "Tô màu tím (purple) cho hình số 2"
            },
            {
              "id": "M04_L4_C3",
              "start": 962.67,
              "end": 992.64,
              "scriptEn": "Colour it **green**. OK.",
              "optionsVi": [
                "Tô màu xanh lá (green) cho hình số 3",
                "Tô màu cam cho hình số 3",
                "Tô màu xanh dương cho hình số 3"
              ],
              "answerVi": "Tô màu xanh lá (green) cho hình số 3"
            },
            {
              "id": "M04_L4_C4",
              "start": 991.84,
              "end": 1007.64,
              "scriptEn": "Colour that **orange**, like a carrot.",
              "optionsVi": [
                "Tô màu cam (orange) cho hình số 4",
                "Tô màu đỏ cho hình số 4",
                "Tô màu vàng cho hình số 4"
              ],
              "answerVi": "Tô màu cam (orange) cho hình số 4"
            },
            {
              "id": "M04_L4_C5",
              "start": 1022.94,
              "end": 1044.74,
              "scriptEn": "Colour it **red**. Right.",
              "optionsVi": [
                "Tô màu đỏ (red) cho hình số 5",
                "Tô màu tím cho hình số 5",
                "Tô màu xanh lá cho hình số 5"
              ],
              "answerVi": "Tô màu đỏ (red) cho hình số 5"
            }
          ],
          "questions": [
            {
              "id": "M04_L4_1",
              "type": "svg_colour",
              "audioSegment": {
                "start": 899.69,
                "end": 915.49
              },
              "prompt": "Câu 1: Tô màu chú ếch **số 1** trên tranh",
              "script": "Colour number 1 **blue**.",
              "answer": "blue"
            },
            {
              "id": "M04_L4_2",
              "type": "svg_colour",
              "audioSegment": {
                "start": 931.54,
                "end": 946.34
              },
              "prompt": "Câu 2: Tô màu chú ếch **số 2** trên tranh",
              "script": "Colour number 2 **purple**.",
              "answer": "purple"
            },
            {
              "id": "M04_L4_3",
              "type": "svg_colour",
              "audioSegment": {
                "start": 962.67,
                "end": 992.64
              },
              "prompt": "Câu 3: Tô màu chú ếch **số 3** trên tranh",
              "script": "Colour number 3 **green**.",
              "answer": "green"
            },
            {
              "id": "M04_L4_4",
              "type": "svg_colour",
              "audioSegment": {
                "start": 991.84,
                "end": 1007.64
              },
              "prompt": "Câu 4: Tô màu chú ếch **số 4** trên tranh",
              "script": "Colour number 4 **orange**.",
              "answer": "orange"
            },
            {
              "id": "M04_L4_5",
              "type": "svg_colour",
              "audioSegment": {
                "start": 1022.94,
                "end": 1044.74
              },
              "prompt": "Câu 5: Tô màu chú ếch **số 5** trên tranh",
              "script": "Colour number 5 **red**.",
              "answer": "red"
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
              "id": "M04_RW1_1",
              "type": "tickcross",
              "image": "images/scenes/mock04_RW_p1_1.png",
              "prompt": "1. This is a cow.",
              "answer": "cross"
            },
            {
              "id": "M04_RW1_2",
              "type": "tickcross",
              "image": "images/scenes/mock04_RW_p1_2.png",
              "prompt": "2. This is a doll.",
              "answer": "tick"
            },
            {
              "id": "M04_RW1_3",
              "type": "tickcross",
              "image": "images/scenes/mock04_RW_p1_3.png",
              "prompt": "3. These are socks.",
              "answer": "cross"
            },
            {
              "id": "M04_RW1_4",
              "type": "tickcross",
              "image": "images/scenes/mock04_RW_p1_4.png",
              "prompt": "4. This is a fish.",
              "answer": "tick"
            },
            {
              "id": "M04_RW1_5",
              "type": "tickcross",
              "image": "images/scenes/mock04_RW_p1_5.png",
              "prompt": "5. These are watermelons.",
              "answer": "tick"
            }
          ]
        },
        {
          "part": 2,
          "title": "Part 2: Look and read. Write YES or NO",
          "instruction": "Bước 1: Đọc hiểu nghĩa tiếng Việt từng câu (ẩn tranh). Đạt ≥80% sẽ mở khóa Bước 2 để nhìn tranh chọn YES / NO!",
          "sceneImage": "images/scenes/mock04_RW_p2.png",
          "step1Title": "Bước 1 / 2: Hiểu nghĩa câu nhận định (chưa mở tranh)",
          "step2ButtonText": "Tiếp tục -> Mở khóa Bước 2: Nhìn tranh chọn YES/NO",
          "step1Prep": [
            {
              "id": "M04_RW2_P1",
              "promptEn": "There is a mouse in the room.",
              "audioEn": "There is a mouse in the room.",
              "optionsVi": [
                "Có một con chuột trong phòng.",
                "Có một con mèo trong phòng.",
                "Có một con chim trong phòng."
              ],
              "answerVi": "Có một con chuột trong phòng."
            },
            {
              "id": "M04_RW2_P2",
              "promptEn": "A boy is playing with a train.",
              "audioEn": "A boy is playing with a train.",
              "optionsVi": [
                "Một cậu bé đang chơi với tàu hỏa.",
                "Một cậu bé đang chơi đàn piano.",
                "Một cậu bé đang ngủ."
              ],
              "answerVi": "Một cậu bé đang chơi với tàu hỏa."
            },
            {
              "id": "M04_RW2_P3",
              "promptEn": "There are blue flowers on the bookcase.",
              "audioEn": "There are blue flowers on the bookcase.",
              "optionsVi": [
                "Có những bông hoa màu xanh dương trên tủ sách.",
                "Có quả bóng trên tủ sách.",
                "Có đồng hồ trên tủ sách."
              ],
              "answerVi": "Có những bông hoa màu xanh dương trên tủ sách."
            },
            {
              "id": "M04_RW2_P4",
              "promptEn": "A baby is holding a ball.",
              "audioEn": "A baby is holding a ball.",
              "optionsVi": [
                "Một em bé đang cầm một quả bóng.",
                "Một em bé đang ăn táo.",
                "Một em bé đang ngủ."
              ],
              "answerVi": "Một em bé đang cầm một quả bóng."
            },
            {
              "id": "M04_RW2_P5",
              "promptEn": "The children are watching television.",
              "audioEn": "The children are watching television.",
              "optionsVi": [
                "Các bạn nhỏ đang xem tivi.",
                "Các bạn nhỏ đang đọc sách.",
                "Các bạn nhỏ đang chạy."
              ],
              "answerVi": "Các bạn nhỏ đang xem tivi."
            }
          ],
          "questions": [
            {
              "id": "M04_RW2_1",
              "type": "yesno",
              "prompt": "1. There is a mouse in the room.",
              "answer": "no"
            },
            {
              "id": "M04_RW2_2",
              "type": "yesno",
              "prompt": "2. A boy is playing with a train.",
              "answer": "no"
            },
            {
              "id": "M04_RW2_3",
              "type": "yesno",
              "prompt": "3. There are blue flowers on the bookcase.",
              "answer": "yes"
            },
            {
              "id": "M04_RW2_4",
              "type": "yesno",
              "prompt": "4. A baby is holding a ball.",
              "answer": "yes"
            },
            {
              "id": "M04_RW2_5",
              "type": "yesno",
              "prompt": "5. The children are watching television.",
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
              "id": "M04_RW3_1",
              "type": "input",
              "image": "images/scenes/mock04_RW_p3_1.png",
              "prompt": "1. (n, s, k, a, e)",
              "answer": "snake"
            },
            {
              "id": "M04_RW3_2",
              "type": "input",
              "image": "images/scenes/mock04_RW_p3_2.png",
              "prompt": "2. (o, k, n, m, e, y)",
              "answer": "monkey"
            },
            {
              "id": "M04_RW3_3",
              "type": "input",
              "image": "images/scenes/mock04_RW_p3_3.png",
              "prompt": "3. (i, g, r, a, e, f, f)",
              "answer": "giraffe"
            },
            {
              "id": "M04_RW3_4",
              "type": "input",
              "image": "images/scenes/mock04_RW_p3_4.png",
              "prompt": "4. (o, c, r, o, d, c, e, i, l)",
              "answer": "crocodile"
            },
            {
              "id": "M04_RW3_5",
              "type": "input",
              "image": "images/scenes/mock04_RW_p3_5.png",
              "prompt": "5. (l, e, e, h, p, a, n, t)",
              "answer": "elephant"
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
              "id": "M04_RW4_A1",
              "section": "1A",
              "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
              "promptEn": "arms",
              "audioEn": "arms",
              "optionsVi": [
                "cánh tay",
                "đôi chân",
                "đôi mắt"
              ],
              "answerVi": "cánh tay"
            },
            {
              "id": "M04_RW4_A2",
              "section": "1A",
              "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
              "promptEn": "bananas",
              "audioEn": "bananas",
              "optionsVi": [
                "những quả chuối",
                "xe đạp",
                "cái cây"
              ],
              "answerVi": "những quả chuối"
            },
            {
              "id": "M04_RW4_A3",
              "section": "1A",
              "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
              "promptEn": "ears",
              "audioEn": "ears",
              "optionsVi": [
                "đôi tai",
                "đôi mắt",
                "bàn chân"
              ],
              "answerVi": "đôi tai"
            },
            {
              "id": "M04_RW4_A4",
              "section": "1A",
              "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
              "promptEn": "eyes",
              "audioEn": "eyes",
              "optionsVi": [
                "đôi mắt",
                "cánh tay",
                "sở thú"
              ],
              "answerVi": "đôi mắt"
            },
            {
              "id": "M04_RW4_A5",
              "section": "1A",
              "sectionTitle": "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ",
              "promptEn": "feet",
              "audioEn": "feet",
              "optionsVi": [
                "bàn chân",
                "quả chuối",
                "cái cây"
              ],
              "answerVi": "bàn chân"
            },
            {
              "id": "M04_RW4_B1",
              "section": "1B",
              "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
              "promptEn": "They can run and jump with their long (1) ___.",
              "audioEn": "They can run and jump with their long.",
              "optionsVi": [
                "Chúng có thể chạy và nhảy với cánh tay dài của mình.",
                "Chúng có xe đạp.",
                "Chúng sống dưới nước."
              ],
              "answerVi": "Chúng có thể chạy và nhảy với cánh tay dài của mình."
            },
            {
              "id": "M04_RW4_B2",
              "section": "1B",
              "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
              "promptEn": "They eat fruit, but (2) ___ are their favourite food.",
              "audioEn": "They eat fruit, but are their favourite food.",
              "optionsVi": [
                "Chúng ăn trái cây, nhưng chuối là món yêu thích nhất.",
                "Chúng ăn bánh mì.",
                "Chúng ăn cá."
              ],
              "answerVi": "Chúng ăn trái cây, nhưng chuối là món yêu thích nhất."
            },
            {
              "id": "M04_RW4_B3",
              "section": "1B",
              "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
              "promptEn": "Lots of monkeys are small, and they have cute (3) ___.",
              "audioEn": "Lots of monkeys are small, and they have cute.",
              "optionsVi": [
                "Nhiều chú khỉ nhỏ nhắn và có đôi tai dễ thương.",
                "Chúng có bốn bánh xe.",
                "Chúng có cánh."
              ],
              "answerVi": "Nhiều chú khỉ nhỏ nhắn và có đôi tai dễ thương."
            },
            {
              "id": "M04_RW4_B4",
              "section": "1B",
              "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
              "promptEn": "They are brown or orange and have big (4) ___.",
              "audioEn": "They are brown or orange and have big.",
              "optionsVi": [
                "Chúng màu nâu hoặc cam và có đôi mắt to.",
                "Chúng có bàn học.",
                "Chúng có mũ."
              ],
              "answerVi": "Chúng màu nâu hoặc cam và có đôi mắt to."
            },
            {
              "id": "M04_RW4_B5",
              "section": "1B",
              "sectionTitle": "Phần 1B – Hiểu nghĩa cả câu chứa chỗ trống",
              "promptEn": "They have ten fingers and two (5) ___, like people.",
              "audioEn": "They have ten fingers and two, like people.",
              "optionsVi": [
                "Chúng có mười ngón tay và hai bàn chân giống con người.",
                "Chúng có hai cái xe đạp.",
                "Chúng có hai cái cây."
              ],
              "answerVi": "Chúng có mười ngón tay và hai bàn chân giống con người."
            }
          ],
          "wordBank": [
            {
              "word": "trees",
              "image": "images/vocab/wb_mock04_trees.png",
              "isExample": true
            },
            {
              "word": "arms",
              "image": "images/vocab/wb_mock04_arms.png"
            },
            {
              "word": "bike",
              "image": "images/vocab/wb_mock04_bike.png"
            },
            {
              "word": "bananas",
              "image": "images/vocab/wb_mock04_bananas.png"
            },
            {
              "word": "ears",
              "image": "images/vocab/wb_mock04_ears.png"
            },
            {
              "word": "feet",
              "image": "images/vocab/wb_mock04_feet.png"
            },
            {
              "word": "zoo",
              "image": "images/vocab/wb_mock04_zoo.png"
            },
            {
              "word": "eyes",
              "image": "images/vocab/wb_mock04_eyes.png"
            }
          ],
          "passage": "Monkeys live in the **(Ví dụ: trees)** with their family and friends. Monkeys are fun. They can run and jump with their long **(1) ___**. They eat fruit, but **(2) ___** are their favourite food. Lots of monkeys are small, and they have cute **(3) ___**. They are brown or orange and have big **(4) ___**. They have ten fingers and two **(5) ___,** like people!",
          "questions": [
            {
              "id": "M04_RW4_1",
              "type": "input",
              "isWordBankInput": true,
              "prompt": "Chỗ trống (1)",
              "answer": "arms"
            },
            {
              "id": "M04_RW4_2",
              "type": "input",
              "isWordBankInput": true,
              "prompt": "Chỗ trống (2)",
              "answer": "bananas"
            },
            {
              "id": "M04_RW4_3",
              "type": "input",
              "isWordBankInput": true,
              "prompt": "Chỗ trống (3)",
              "answer": "ears"
            },
            {
              "id": "M04_RW4_4",
              "type": "input",
              "isWordBankInput": true,
              "prompt": "Chỗ trống (4)",
              "answer": "eyes"
            },
            {
              "id": "M04_RW4_5",
              "type": "input",
              "isWordBankInput": true,
              "prompt": "Chỗ trống (5)",
              "answer": "feet"
            }
          ]
        },
        {
          "part": 5,
          "title": "Part 5: Look at the pictures and read the questions. Write one-word answers",
          "instruction": "Bước 1: Hiểu nghĩa các câu hỏi. Đạt ≥80% sẽ mở khóa Bước 2 để xem 3 tranh câu chuyện và trả lời 1 từ!",
          "storyImages": [
            "images/scenes/mock04_RW_p5_1.png",
            "images/scenes/mock04_RW_p5_2.png",
            "images/scenes/mock04_RW_p5_3.png"
          ],
          "step1Title": "Bước 1 / 2: Hiểu nghĩa câu hỏi trước khi xem tranh",
          "step1Prep": [
            {
              "id": "M04_RW5_P1",
              "promptEn": "What is the woman holding?",
              "audioEn": "What is the woman holding?",
              "optionsVi": [
                "Người phụ nữ đang cầm gì?",
                "Người phụ nữ đang đi đâu?",
                "Người phụ nữ mặc gì?"
              ],
              "answerVi": "Người phụ nữ đang cầm gì?"
            },
            {
              "id": "M04_RW5_P2",
              "promptEn": "Where are the jeans?",
              "audioEn": "Where are the jeans?",
              "optionsVi": [
                "Quần bò ở đâu?",
                "Ai mặc quần bò?",
                "Quần bò màu gì?"
              ],
              "answerVi": "Quần bò ở đâu?"
            },
            {
              "id": "M04_RW5_P3",
              "promptEn": "What is the girl in the blue dress looking at?",
              "audioEn": "What is the girl in the blue dress looking at?",
              "optionsVi": [
                "Bạn gái mặc váy xanh đang nhìn gì?",
                "Bạn gái đang ăn gì?",
                "Bạn gái đang ở đâu?"
              ],
              "answerVi": "Bạn gái mặc váy xanh đang nhìn gì?"
            },
            {
              "id": "M04_RW5_P4",
              "promptEn": "Where are the people now?",
              "audioEn": "Where are the people now?",
              "optionsVi": [
                "Bây giờ mọi người đang ở đâu?",
                "Họ đang đi xe gì?",
                "Trời đang mưa phải không?"
              ],
              "answerVi": "Bây giờ mọi người đang ở đâu?"
            },
            {
              "id": "M04_RW5_P5",
              "promptEn": "What are they holding?",
              "audioEn": "What are they holding?",
              "optionsVi": [
                "Họ đang cầm gì?",
                "Họ đang ăn gì?",
                "Họ đang chơi gì?"
              ],
              "answerVi": "Họ đang cầm gì?"
            }
          ],
          "questions": [
            {
              "id": "M04_RW5_1",
              "type": "input",
              "prompt": "1. What is the woman holding? (Picture 1) → a _____",
              "answer": "handbag",
              "altAnswers": [
                "bag"
              ]
            },
            {
              "id": "M04_RW5_2",
              "type": "input",
              "prompt": "2. Where are the jeans? (Picture 2) → on the _____",
              "answer": "chair",
              "altAnswers": []
            },
            {
              "id": "M04_RW5_3",
              "type": "input",
              "prompt": "3. What is the girl in the blue dress looking at? (Picture 2) → a _____",
              "answer": "T-shirt",
              "altAnswers": [
                "shoes"
              ]
            },
            {
              "id": "M04_RW5_4",
              "type": "input",
              "prompt": "4. Where are the people now? (Picture 3) → in front of a _____",
              "answer": "house",
              "altAnswers": [
                "shop"
              ]
            },
            {
              "id": "M04_RW5_5",
              "type": "input",
              "prompt": "5. What are they holding? (Picture 3) → some big _____",
              "answer": "bags",
              "altAnswers": [
                "toys"
              ]
            }
          ]
        }
      ]
    },
    "speaking": {
      "interactive": {
        "sceneImage": "images/scenes/mock04_S_scene.png",
        "hotspots": {
          "cat": {
            "x": 14,
            "y": 58,
            "r": 9,
            "label": "the cat"
          },
          "car": {
            "x": 58,
            "y": 59,
            "r": 10,
            "label": "the car"
          },
          "children": {
            "x": 29,
            "y": 68,
            "r": 12,
            "label": "the children"
          },
          "birds": {
            "x": 48,
            "y": 18,
            "r": 11,
            "label": "the birds"
          },
          "dog": {
            "x": 69,
            "y": 77,
            "r": 10,
            "label": "the dog"
          },
          "baby": {
            "x": 57,
            "y": 77,
            "r": 10,
            "label": "the baby"
          },
          "flowers": {
            "x": 78,
            "y": 74,
            "r": 10,
            "label": "the flowers"
          },
          "man": {
            "x": 91,
            "y": 65,
            "r": 11,
            "label": "the man"
          }
        },
        "pointHotspotKeys": [
          "car",
          "children"
        ],
        "dropZones": {
          "under_birds": {
            "x": 48,
            "y": 30,
            "r": 12,
            "label": "dưới đàn chim"
          },
          "between_dog_baby": {
            "x": 63,
            "y": 77,
            "r": 12,
            "label": "giữa con chó và em bé"
          }
        },
        "part1Cards": [
          {
            "id": "guitar",
            "label": "guitar",
            "image": "images/scenes/obj_mock04_guitar.png"
          },
          {
            "id": "goat",
            "label": "goat",
            "image": "images/scenes/obj_mock04_goat.png"
          },
          {
            "id": "jacket",
            "label": "jacket",
            "image": "images/scenes/obj_mock04_jacket.png"
          },
          {
            "id": "apple",
            "label": "apple",
            "image": "images/scenes/obj_mock04_apple.png"
          },
          {
            "id": "frog",
            "label": "frog",
            "image": "images/scenes/obj_mock04_frog.png"
          },
          {
            "id": "ball",
            "label": "ball",
            "image": "images/scenes/obj_mock04_ball.png"
          },
          {
            "id": "banana",
            "label": "banana",
            "image": "images/scenes/obj_mock04_banana.png"
          },
          {
            "id": "watch",
            "label": "watch",
            "image": "images/scenes/obj_mock04_watch.png"
          }
        ],
        "steps": [
          {
            "id": "SP_INTRO",
            "partLabel": "Mở đầu",
            "mode": "speak",
            "examinerEn": "Hello. My name's Jane. What's your name?",
            "questionVi": "Tên của con là gì?",
            "backupEn": "Is your name Mary?",
            "evalType": "open",
            "topic": "name",
            "sampleAnswer": "My name's Mary."
          },
          {
            "id": "SP_P1_INTRO",
            "partLabel": "Part 1: Làm quen tranh",
            "mode": "scene_intro",
            "highlightKey": "cat",
            "examinerEn": "Look at this. This is a street. There are some people and the sun is shining. Here's a cat.",
            "hintVi": "Đây là con mèo trên bức tường."
          },
          {
            "id": "SP_P1_CAR",
            "partLabel": "Part 1: Chạm 1/2",
            "mode": "point_scene",
            "targetKey": "car",
            "examinerEn": "Where is the car?",
            "questionVi": "Chiếc ô tô ở đâu?",
            "backupEn": "Is this the car?",
            "hintVi": "Chạm vào chiếc ô tô màu đỏ!"
          },
          {
            "id": "SP_P1_CHILDREN",
            "partLabel": "Part 1: Chạm 2/2",
            "mode": "point_scene",
            "targetKey": "children",
            "examinerEn": "Where are the children?",
            "questionVi": "Các bạn nhỏ ở đâu?",
            "backupEn": "Are these the children?",
            "hintVi": "Chạm vào các bạn nhỏ trên đường!"
          },
          {
            "id": "SP_P1_GUITAR",
            "partLabel": "Part 1: Thẻ 1/2 – Guitar",
            "mode": "pick_and_place",
            "cardId": "guitar",
            "dropZoneKey": "under_birds",
            "pickExaminerEn": "Which is the guitar?",
            "pickHintVi": "Chọn thẻ đàn ghi-ta (guitar).",
            "placeExaminerEn": "Now you put the guitar under the birds.",
            "placeBackupEn": "Under the birds.",
            "placeHintVi": "Đặt đàn ghi-ta phía dưới đàn chim."
          },
          {
            "id": "SP_P1_GOAT",
            "partLabel": "Part 1: Thẻ 2/2 – Goat",
            "mode": "pick_and_place",
            "cardId": "goat",
            "dropZoneKey": "between_dog_baby",
            "pickExaminerEn": "Which is the goat?",
            "pickHintVi": "Chọn thẻ con dê (goat).",
            "placeExaminerEn": "Now put the goat between the dog and the baby.",
            "placeBackupEn": "Between the dog and the baby.",
            "placeHintVi": "Đặt con dê giữa con chó và em bé."
          },
          {
            "id": "SP_P2_FLOWERS_1",
            "partLabel": "Part 2: Flowers (1/3)",
            "mode": "scene_speak",
            "highlightKey": "flowers",
            "examinerEn": "What's this?",
            "questionVi": "Đây là gì?",
            "backupEn": "Is it a flower?",
            "evalType": "fixed",
            "keywords": [
              "flower",
              "flowers"
            ],
            "sampleAnswer": "It's a flower."
          },
          {
            "id": "SP_P2_FLOWERS_2",
            "partLabel": "Part 2: Flowers (2/3)",
            "mode": "scene_speak",
            "highlightKey": "flowers",
            "examinerEn": "What colour is it?",
            "questionVi": "Nó màu gì?",
            "backupEn": "Is it red or yellow?",
            "evalType": "fixed",
            "keywords": [
              "red",
              "yellow"
            ],
            "sampleAnswer": "Red and yellow."
          },
          {
            "id": "SP_P2_FLOWERS_3",
            "partLabel": "Part 2: Flowers (3/3)",
            "mode": "scene_speak",
            "highlightKey": "flowers",
            "examinerEn": "How many flowers are there?",
            "questionVi": "Có mấy bông hoa?",
            "backupEn": "Are there five?",
            "evalType": "fixed",
            "keywords": [
              "five",
              "5"
            ],
            "sampleAnswer": "Five."
          },
          {
            "id": "SP_P2_BABY",
            "partLabel": "Part 2: Baby",
            "mode": "scene_speak",
            "highlightKey": "baby",
            "examinerEn": "What's the baby doing?",
            "questionVi": "Em bé đang làm gì?",
            "backupEn": "Is the baby sleeping?",
            "evalType": "fixed",
            "keywords": [
              "sleep",
              "sleeping"
            ],
            "sampleAnswer": "Sleeping."
          },
          {
            "id": "SP_P2_MAN",
            "partLabel": "Part 2: Man",
            "mode": "scene_speak",
            "highlightKey": "man",
            "examinerEn": "Tell me about the man.",
            "questionVi": "Hãy kể về người đàn ông.",
            "backupEn": "Is he sitting?",
            "evalType": "fixed",
            "keywords": [
              "sitting",
              "bench",
              "man",
              "smiling"
            ],
            "sampleAnswer": "He's sitting on a bench."
          },
          {
            "id": "SP_P3_JACKET",
            "partLabel": "Part 3: Jacket",
            "mode": "card_speak",
            "cardImage": "images/scenes/obj_mock04_jacket.png",
            "examinerEn": "What's this? Do you wear a jacket to school?",
            "questionVi": "Đây là cái gì? Con có mặc áo khoác đi học không?",
            "backupEn": "Is it a jacket?",
            "evalType": "fixed",
            "keywords": [
              "jacket",
              "yes",
              "no"
            ],
            "sampleAnswer": "It's a jacket. Yes, I do."
          },
          {
            "id": "SP_P4_1",
            "partLabel": "Part 4: Personal",
            "mode": "speak",
            "examinerEn": "What's your friend's name? How old is he or she?",
            "questionVi": "Tên bạn của con là gì? Bạn ấy mấy tuổi?",
            "backupEn": "Is he 8?",
            "evalType": "open",
            "topic": "name",
            "sampleAnswer": "My friend's name is Minh. He's eight."
          },
          {
            "id": "SP_END",
            "partLabel": "Hoàn thành",
            "mode": "finish",
            "examinerEn": "OK. Thank you. Goodbye!",
            "hintVi": "Tuyệt vời! Con đã hoàn thành Mock Test 04!"
          }
        ]
      },
      "parts": [
        {
          "part": 1,
          "title": "Part 1: Street Scene",
          "questions": [
            {
              "id": "M04_S1",
              "prompt": "Where's the car/children? Put guitar/goat.",
              "sampleAnswer": "Here it is."
            }
          ]
        }
      ]
    }
  }
];
