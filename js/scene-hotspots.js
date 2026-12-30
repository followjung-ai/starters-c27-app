/**
 * Quản lý ảnh minh họa 2D Cartoon (images/scenes/<ten-file>.png) + Điểm chạm Hotspot (x%, y%)
 * - BỎ hoàn toàn ghi chú chữ tiếng Việt đè trên tranh -> chỉ dùng nút tròn nhỏ gọn đánh số (1..5, ★)
 * - Tự tính tọa độ thực (getBoundingClientRect + ResizeObserver) để đường dây nối SVG luôn dính chuẩn tâm
 *   Tên nhân vật <-> tâm nút tròn trên mọi màn hình điện thoại / iPad / máy tính!
 */
window.SCENE_HOTSPOTS = {
  // ===== SUCCEED IN STARTERS – TEST 1 (100% ĐÚNG ĐỀ THẬT & TỌA ĐỘ ĐÃ ĐO TRÊN ẢNH 2D) =====
  succeed_t1_L_p1: {
    image: "images/scenes/succeed_t1_L_p1.png",
    title: "Succeed in Starters – Test 1 (Listening Part 1)",
    names: [
      { id: "Alice", label: "Alice" },
      { id: "Nick", label: "Nick" },
      { id: "Matt", label: "Matt" },
      { id: "Dan", label: "Dan" },
      { id: "Tom", label: "Tom" },
      { id: "Bill", label: "Bill" },
      { id: "Jill", label: "Jill" }
    ],
    hotspots: [
      { id: "ST1_L1_EX", x: 14, y: 56, isExample: true, exampleName: "Nick" },
      { id: "ST1_L1_1", x: 59, y: 63 },
      { id: "ST1_L1_2", x: 49, y: 69 },
      { id: "ST1_L1_3", x: 28, y: 78 },
      { id: "ST1_L1_4", x: 82, y: 72 },
      { id: "ST1_L1_5", x: 71, y: 48 }
    ]
  },

  succeed_t1_L_p4: {
    image: "images/scenes/succeed_t1_L_p4.png",
    title: "Succeed in Starters – Test 1 (Listening Part 4 – 6 Cats)",
    hotspots: [
      { id: "ST1_L4_EX", x: 21, y: 68, isExample: true, exampleColor: "red" },
      { id: "ST1_L4_1", x: 93, y: 44 },
      { id: "ST1_L4_2", x: 76, y: 82 },
      { id: "ST1_L4_3", x: 11, y: 55 },
      { id: "ST1_L4_4", x: 40, y: 54 },
      { id: "ST1_L4_5", x: 54, y: 62 }
    ]
  },

  // ===== SUCCEED IN STARTERS – TEST 2 =====
  succeed_t2_L_p1: {
    image: "images/scenes/succeed_t2_L_p1.png",
    title: "Succeed in Starters – Test 2 (Listening Part 1 – Beach)",
    names: [
      { id: "Anna", label: "Anna" },
      { id: "Sue", label: "Sue" },
      { id: "Grace", label: "Grace" },
      { id: "Ben", label: "Ben" },
      { id: "Mark", label: "Mark" },
      { id: "Sam", label: "Sam" },
      { id: "Alex", label: "Alex" }
    ],
    hotspots: [
      { id: "ST2_L1_EX", x: 16, y: 69, isExample: true, exampleName: "Sam" },
      { id: "ST2_L1_1", x: 32, y: 51 },
      { id: "ST2_L1_2", x: 42, y: 70 },
      { id: "ST2_L1_3", x: 59, y: 74 },
      { id: "ST2_L1_4", x: 66, y: 46 },
      { id: "ST2_L1_5", x: 90, y: 58 }
    ]
  },

  succeed_t2_L_p4: {
    image: "images/scenes/succeed_t2_L_p4.png",
    title: "Succeed in Starters – Test 2 (Listening Part 4 – 6 Socks)",
    hotspots: [
      { id: "ST2_L4_EX", x: 21, y: 29, isExample: true, exampleColor: "orange" },
      { id: "ST2_L4_1", x: 31, y: 45 },
      { id: "ST2_L4_2", x: 27, y: 81 },
      { id: "ST2_L4_3", x: 66, y: 33 },
      { id: "ST2_L4_4", x: 90, y: 51 },
      { id: "ST2_L4_5", x: 66, y: 71 }
    ]
  },

  // ===== SUCCEED IN STARTERS – TEST 3 =====
  succeed_t3_L_p1: {
    image: "images/scenes/succeed_t3_L_p1.png",
    title: "Succeed in Starters – Test 3 (Listening Part 1 – Garden Pool)",
    names: [
      { id: "Tom", label: "Tom" },
      { id: "Eva", label: "Eva" },
      { id: "Grace", label: "Grace" },
      { id: "Ben", label: "Ben" },
      { id: "May", label: "May" },
      { id: "Nick", label: "Nick" },
      { id: "Anna", label: "Anna" }
    ],
    hotspots: [
      { id: "ST3_L1_EX", x: 80, y: 62, isExample: true, exampleName: "Tom" },
      { id: "ST3_L1_1", x: 21, y: 70 },
      { id: "ST3_L1_2", x: 39, y: 32 },
      { id: "ST3_L1_3", x: 55, y: 39 },
      { id: "ST3_L1_4", x: 82, y: 26 },
      { id: "ST3_L1_5", x: 68, y: 61 }
    ]
  },

  succeed_t3_L_p4: {
    image: "images/scenes/succeed_t3_L_p4.png",
    title: "Succeed in Starters – Test 3 (Listening Part 4 – 6 Clocks)",
    hotspots: [
      { id: "ST3_L4_EX", x: 15, y: 45, isExample: true, exampleColor: "green" },
      { id: "ST3_L4_1", x: 37, y: 25 },
      { id: "ST3_L4_2", x: 36, y: 86 },
      { id: "ST3_L4_3", x: 42, y: 46 },
      { id: "ST3_L4_4", x: 65, y: 40 },
      { id: "ST3_L4_5", x: 92, y: 47 }
    ]
  },

  // ===== SUCCEED IN STARTERS – TEST 4 =====
  succeed_t4_L_p1: {
    image: "images/scenes/succeed_t4_L_p1.png",
    title: "Succeed in Starters – Test 4 (Listening Part 1 – Math Class)",
    names: [
      { id: "Alex", label: "Alex" },
      { id: "Mark", label: "Mark" },
      { id: "Grace", label: "Grace" },
      { id: "Hugo", label: "Hugo" },
      { id: "Ben", label: "Ben" },
      { id: "Alice", label: "Alice" },
      { id: "Anna", label: "Anna" }
    ],
    hotspots: [
      { id: "ST4_L1_EX", x: 77, y: 51, isExample: true, exampleName: "Alice" },
      { id: "ST4_L1_1", x: 65, y: 51 },
      { id: "ST4_L1_2", x: 57, y: 62 },
      { id: "ST4_L1_3", x: 12, y: 62 },
      { id: "ST4_L1_4", x: 48, y: 41 },
      { id: "ST4_L1_5", x: 37, y: 75 }
    ]
  },

  succeed_t4_L_p4: {
    image: "images/scenes/succeed_t4_L_p4.png",
    title: "Succeed in Starters – Test 4 (Listening Part 4 – 6 Pears)",
    hotspots: [
      { id: "ST4_L4_EX", x: 63, y: 73, isExample: true, exampleColor: "blue" },
      { id: "ST4_L4_1", x: 20, y: 74 },
      { id: "ST4_L4_2", x: 42, y: 63 },
      { id: "ST4_L4_3", x: 45, y: 92 },
      { id: "ST4_L4_4", x: 54, y: 48 },
      { id: "ST4_L4_5", x: 27, y: 53 }
    ]
  },

  // ===== SUCCEED IN STARTERS – TEST 5 =====
  succeed_t5_L_p1: {
    image: "images/scenes/succeed_t5_L_p1.png",
    title: "Succeed in Starters – Test 5 (Listening Part 1 – School Yard)",
    names: [
      { id: "Pat", label: "Pat" },
      { id: "Matt", label: "Matt" },
      { id: "Grace", label: "Grace" },
      { id: "Hugo", label: "Hugo" },
      { id: "Lucy", label: "Lucy" },
      { id: "Anna", label: "Anna" },
      { id: "Bill", label: "Bill" }
    ],
    hotspots: [
      { id: "ST5_L1_EX", x: 87, y: 50, isExample: true, exampleName: "Bill" },
      { id: "ST5_L1_1", x: 14, y: 52 },
      { id: "ST5_L1_2", x: 29, y: 55 },
      { id: "ST5_L1_3", x: 43, y: 50 },
      { id: "ST5_L1_4", x: 58, y: 52 },
      { id: "ST5_L1_5", x: 72, y: 54 }
    ]
  },

  succeed_t5_L_p4: {
    image: "images/scenes/succeed_t5_L_p4.png",
    title: "Succeed in Starters – Test 5 (Listening Part 4 – 6 Flowers)",
    hotspots: [
      { id: "ST5_L4_EX", x: 90, y: 44, isExample: true, exampleColor: "pink" },
      { id: "ST5_L4_1", x: 36, y: 48 },
      { id: "ST5_L4_2", x: 50, y: 56 },
      { id: "ST5_L4_3", x: 13, y: 60 },
      { id: "ST5_L4_4", x: 66, y: 70 },
      { id: "ST5_L4_5", x: 56, y: 20 }
    ]
  },

  // ===== SUCCEED IN STARTERS – TEST 6 =====
  succeed_t6_L_p1: {
    image: "images/scenes/succeed_t6_L_p1.png",
    title: "Succeed in Starters – Test 6 (Listening Part 1 – Bedroom Friends)",
    names: [
      { id: "Dan", label: "Dan" },
      { id: "Grace", label: "Grace" },
      { id: "Ben", label: "Ben" },
      { id: "Hugo", label: "Hugo" },
      { id: "Sam", label: "Sam" },
      { id: "Eva", label: "Eva" },
      { id: "Pat", label: "Pat" }
    ],
    hotspots: [
      { id: "ST6_L1_EX", x: 90, y: 44, isExample: true, exampleName: "Dan" },
      { id: "ST6_L1_1", x: 12, y: 54 },
      { id: "ST6_L1_2", x: 34, y: 60 },
      { id: "ST6_L1_3", x: 44, y: 48 },
      { id: "ST6_L1_4", x: 57, y: 50 },
      { id: "ST6_L1_5", x: 72, y: 57 }
    ]
  },

  succeed_t6_L_p4: {
    image: "images/scenes/succeed_t6_L_p4.png",
    title: "Succeed in Starters – Test 6 (Listening Part 4 – 6 Monkeys)",
    hotspots: [
      { id: "ST6_L4_EX", x: 40, y: 38, isExample: true, exampleColor: "brown" },
      { id: "ST6_L4_1", x: 13, y: 56 },
      { id: "ST6_L4_2", x: 27, y: 51 },
      { id: "ST6_L4_3", x: 36, y: 70 },
      { id: "ST6_L4_4", x: 57, y: 73 },
      { id: "ST6_L4_5", x: 79, y: 73 }
    ]
  },

  // ===== SUCCEED IN STARTERS – TEST 7 =====
  succeed_t7_L_p1: {
    image: "images/scenes/succeed_t7_L_p1.png",
    title: "Succeed in Starters – Test 7 (Listening Part 1 – Treehouse)",
    names: [
      { id: "Bill", label: "Bill" },
      { id: "Alice", label: "Alice" },
      { id: "Pat", label: "Pat" },
      { id: "Matt", label: "Matt" },
      { id: "May", label: "May" },
      { id: "Sam", label: "Sam" },
      { id: "Tom", label: "Tom" }
    ],
    hotspots: [
      { id: "ST7_L1_EX", x: 87, y: 63, isExample: true, exampleName: "Bill" },
      { id: "ST7_L1_1", x: 14, y: 68 },
      { id: "ST7_L1_2", x: 31, y: 80 },
      { id: "ST7_L1_3", x: 43, y: 66 },
      { id: "ST7_L1_4", x: 59, y: 68 },
      { id: "ST7_L1_5", x: 75, y: 81 }
    ]
  },

  succeed_t7_L_p4: {
    image: "images/scenes/succeed_t7_L_p4.png",
    title: "Succeed in Starters – Test 7 (Listening Part 4 – 6 Toy Cars)",
    hotspots: [
      { id: "ST7_L4_EX", x: 71, y: 20, isExample: true, exampleColor: "blue" },
      { id: "ST7_L4_1", x: 14, y: 82 },
      { id: "ST7_L4_2", x: 34, y: 86 },
      { id: "ST7_L4_3", x: 48, y: 56 },
      { id: "ST7_L4_4", x: 68, y: 86 },
      { id: "ST7_L4_5", x: 84, y: 70 }
    ]
  },

  // ===== SUCCEED IN STARTERS – TEST 8 =====
  succeed_t8_L_p1: {
    image: "images/scenes/succeed_t8_L_p1.png",
    title: "Succeed in Starters – Test 8 (Listening Part 1 – Playground)",
    names: [
      { id: "Ben", label: "Ben" },
      { id: "Alice", label: "Alice" },
      { id: "Grace", label: "Grace" },
      { id: "Mark", label: "Mark" },
      { id: "Bill", label: "Bill" },
      { id: "Lucy", label: "Lucy" },
      { id: "Sam", label: "Sam" }
    ],
    hotspots: [
      { id: "ST8_L1_EX", x: 88, y: 52, isExample: true, exampleName: "Ben" },
      { id: "ST8_L1_1", x: 11, y: 51 },
      { id: "ST8_L1_2", x: 35, y: 42 },
      { id: "ST8_L1_3", x: 49, y: 64 },
      { id: "ST8_L1_4", x: 61, y: 41 },
      { id: "ST8_L1_5", x: 74, y: 48 }
    ]
  },

  succeed_t8_L_p4: {
    image: "images/scenes/succeed_t8_L_p4.png",
    title: "Succeed in Starters – Test 8 (Listening Part 4 – 6 Birds)",
    hotspots: [
      { id: "ST8_L4_EX", x: 19, y: 43, isExample: true, exampleColor: "brown" },
      { id: "ST8_L4_1", x: 25, y: 52 },
      { id: "ST8_L4_2", x: 59, y: 48 },
      { id: "ST8_L4_3", x: 66, y: 61 },
      { id: "ST8_L4_4", x: 44, y: 83 },
      { id: "ST8_L4_5", x: 78, y: 80 }
    ]
  },

  // ===== AUTHENTIC STARTERS 1 – TEST 1 =====
  auth1_t1_L_p1: {
    image: "images/scenes/auth1_t1_L_p1.png",
    title: "Authentic Starters 1 – Test 1 (Listening Part 1 – Park Friends)",
    names: [
      { id: "Mark", label: "Mark" },
      { id: "Eva", label: "Eva" },
      { id: "Dan", label: "Dan" },
      { id: "Alice", label: "Alice" },
      { id: "Grace", label: "Grace" },
      { id: "Nick", label: "Nick" },
      { id: "Alex", label: "Alex" }
    ],
    hotspots: [
      { id: "A1T1_L1_EX", x: 14, y: 70, isExample: true, exampleName: "Mark" },
      { id: "A1T1_L1_1", x: 28, y: 44 },
      { id: "A1T1_L1_2", x: 41, y: 44 },
      { id: "A1T1_L1_3", x: 56, y: 56 },
      { id: "A1T1_L1_4", x: 69, y: 40 },
      { id: "A1T1_L1_5", x: 86, y: 59 }
    ]
  },

  auth1_t1_L_p4: {
    image: "images/scenes/auth1_t1_L_p4.png",
    title: "Authentic Starters 1 – Test 1 (Listening Part 4 – 6 Cakes)",
    hotspots: [
      { id: "A1T1_L4_EX", x: 64, y: 24, isExample: true, exampleColor: "brown" },
      { id: "A1T1_L4_1", x: 44, y: 55 },
      { id: "A1T1_L4_2", x: 23, y: 62 },
      { id: "A1T1_L4_3", x: 73, y: 74 },
      { id: "A1T1_L4_4", x: 56, y: 66 },
      { id: "A1T1_L4_5", x: 88, y: 43 }
    ]
  },

  // ===== AUTHENTIC STARTERS 1 – TEST 2 =====
  auth1_t2_L_p1: {
    image: "images/scenes/auth1_t2_L_p1.png",
    title: "Authentic Starters 1 – Test 2 (Listening Part 1 – Beach Friends)",
    names: [
      { id: "Mark", label: "Mark" },
      { id: "Jill", label: "Jill" },
      { id: "Pat", label: "Pat" },
      { id: "Alice", label: "Alice" },
      { id: "Tom", label: "Tom" },
      { id: "Grace", label: "Grace" },
      { id: "Hugo", label: "Hugo" }
    ],
    hotspots: [
      { id: "A1T2_L1_EX", x: 40, y: 62, isExample: true, exampleName: "Tom" },
      { id: "A1T2_L1_1", x: 24, y: 67 },
      { id: "A1T2_L1_2", x: 90, y: 49 },
      { id: "A1T2_L1_3", x: 20, y: 45 },
      { id: "A1T2_L1_4", x: 76, y: 26 },
      { id: "A1T2_L1_5", x: 74, y: 65 }
    ]
  },

  auth1_t2_L_p4: {
    image: "images/scenes/auth1_t2_L_p4.png",
    title: "Authentic Starters 1 – Test 2 (Listening Part 4 – 6 Toy Cars)",
    hotspots: [
      { id: "A1T2_L4_EX", x: 31, y: 69, isExample: true, exampleColor: "brown" },
      { id: "A1T2_L4_1", x: 83, y: 45 },
      { id: "A1T2_L4_2", x: 19, y: 75 },
      { id: "A1T2_L4_3", x: 51, y: 58 },
      { id: "A1T2_L4_4", x: 65, y: 59 },
      { id: "A1T2_L4_5", x: 82, y: 66 }
    ]
  },

  // ===== AUTHENTIC STARTERS 1 – TEST 3 =====
  auth1_t3_L_p1: {
    image: "images/scenes/auth1_t3_L_p1.png",
    title: "Authentic Starters 1 – Test 3 (Listening Part 1 – Classroom Friends)",
    names: [
      { id: "Matt", label: "Matt" },
      { id: "Tom", label: "Tom" },
      { id: "Hugo", label: "Hugo" },
      { id: "Lucy", label: "Lucy" },
      { id: "Sue", label: "Sue" },
      { id: "Jill", label: "Jill" },
      { id: "Alex", label: "Alex" }
    ],
    hotspots: [
      { id: "A1T3_L1_EX", x: 17, y: 50, isExample: true, exampleName: "Hugo" },
      { id: "A1T3_L1_1", x: 31, y: 38 },
      { id: "A1T3_L1_2", x: 40, y: 63 },
      { id: "A1T3_L1_3", x: 90, y: 58 },
      { id: "A1T3_L1_4", x: 58, y: 66 },
      { id: "A1T3_L1_5", x: 71, y: 56 }
    ]
  },

  auth1_t3_L_p4: {
    image: "images/scenes/auth1_t3_L_p4.png",
    title: "Authentic Starters 1 – Test 3 (Listening Part 4 – 6 Birds)",
    hotspots: [
      { id: "A1T3_L4_EX", x: 87, y: 50, isExample: true, exampleColor: "blue" },
      { id: "A1T3_L4_1", x: 24, y: 60 },
      { id: "A1T3_L4_2", x: 68, y: 56 },
      { id: "A1T3_L4_3", x: 41, y: 69 },
      { id: "A1T3_L4_4", x: 21, y: 90 },
      { id: "A1T3_L4_5", x: 64, y: 20 }
    ]
  },

  mock01_L_p1: {
    image: "images/scenes/mock01_L_p1.png",
    title: "Bữa tiệc sinh nhật (Mock Test 01 – Part 1)",
    names: [
      { id: "Alice", label: "Alice" },
      { id: "Eva", label: "Eva" },
      { id: "Matt", label: "Matt" },
      { id: "Nick", label: "Nick" },
      { id: "Hugo", label: "Hugo" },
      { id: "Grace", label: "Grace" },
      { id: "Mark", label: "Mark" }
    ],
    hotspots: [
      { id: "L1_EX", x: 15, y: 52, isExample: true, exampleName: "Eva" },
      { id: "L1_1", x: 58, y: 48 },
      { id: "L1_2", x: 84, y: 66 },
      { id: "L1_3", x: 30, y: 34 },
      { id: "L1_4", x: 44, y: 46 },
      { id: "L1_5", x: 72, y: 52 }
    ]
  },

  mock01_L_p4: {
    image: "images/scenes/mock01_L_p4.png",
    title: "Phòng khách tô màu Robot (Mock Test 01 – Part 4)",
    hotspots: [
      { id: "L4_EX", x: 14, y: 68, isExample: true, exampleColor: "orange" },
      { id: "L4_1", x: 50, y: 68 },
      { id: "L4_2", x: 80, y: 38 },
      { id: "L4_3", x: 32, y: 78 },
      { id: "L4_4", x: 22, y: 26 },
      { id: "L4_5", x: 50, y: 38 }
    ]
  },

  park_L_p1: {
    image: "images/scenes/park_L_p1.png",
    title: "Bối cảnh công viên (Listening Part 1)",
    names: [
      { id: "Ben", label: "Ben" },
      { id: "Anna", label: "Anna" },
      { id: "Dan", label: "Dan" },
      { id: "Sue", label: "Sue" },
      { id: "May", label: "May" },
      { id: "Bill", label: "Bill" },
      { id: "Sam", label: "Sam" }
    ],
    hotspots: [
      { id: "P1_EX", x: 14, y: 50, isExample: true, exampleName: "Sue" },
      { id: "P1_1", x: 32, y: 64 },
      { id: "P1_2", x: 48, y: 38 },
      { id: "P1_3", x: 66, y: 34 },
      { id: "P1_4", x: 84, y: 52 },
      { id: "P1_5", x: 62, y: 72 }
    ]
  },

  livingroom_L_p4: {
    image: "images/scenes/livingroom_L_p4.png",
    title: "Phòng khách tô màu (Listening Part 4)",
    hotspots: [
      { id: "P4_EX", x: 14, y: 68, isExample: true, exampleColor: "orange" },
      { id: "P4_1", x: 50, y: 68 },
      { id: "P4_2", x: 80, y: 38 },
      { id: "P4_3", x: 32, y: 78 },
      { id: "P4_4", x: 22, y: 26 },
      { id: "P4_5", x: 50, y: 38 }
    ]
  },

  // ===== AUTHENTIC STARTERS 2 (TESTS 1-3) =====
  auth2_t1_L_p1: {
      "image": "images/scenes/auth2_t1_L_p1.png",
      "title": "Authentic Starters 2 – Test 1 (Listening Part 1 – Friends in the Park)",
      "names": [
          {
              "id": "Pat",
              "label": "Pat"
          },
          {
              "id": "Mark",
              "label": "Mark"
          },
          {
              "id": "Jill",
              "label": "Jill"
          },
          {
              "id": "Lucy",
              "label": "Lucy"
          },
          {
              "id": "Hugo",
              "label": "Hugo"
          },
          {
              "id": "Alice",
              "label": "Alice"
          },
          {
              "id": "Kim",
              "label": "Kim"
          }
      ],
      "hotspots": [
          {"id":"A2T1_L1_EX","x":73,"y":55,"isExample":true,"exampleName":"Alice"},
          {"id":"A2T1_L1_1","x":33,"y":56},
          {"id":"A2T1_L1_2","x":46,"y":42},
          {"id":"A2T1_L1_3","x":13,"y":60},
          {"id":"A2T1_L1_4","x":60,"y":40},
          {"id":"A2T1_L1_5","x":88,"y":43}
      ]
  },

  auth2_t1_L_p4: {
      "image": "images/scenes/auth2_t1_L_p4.png",
      "title": "Authentic Starters 2 – Test 1 (Listening Part 4 – 6 Cakes)",
      "hotspots": [
          {"id":"A2T1_L4_EX","x":54,"y":62,"isExample":true,"exampleColor":"yellow"},
          {"id":"A2T1_L4_1","x":70,"y":52},
          {"id":"A2T1_L4_2","x":73,"y":25},
          {"id":"A2T1_L4_3","x":28,"y":36},
          {"id":"A2T1_L4_4","x":16,"y":73},
          {"id":"A2T1_L4_5","x":38,"y":44}
      ]
  },

  auth2_t2_L_p1: {
      "image": "images/scenes/auth2_t2_L_p1.png",
      "title": "Authentic Starters 2 – Test 2 (Listening Part 1 – Friends at School)",
      "names": [
          {
              "id": "Ben",
              "label": "Ben"
          },
          {
              "id": "Grace",
              "label": "Grace"
          },
          {
              "id": "Mark",
              "label": "Mark"
          },
          {
              "id": "Kim",
              "label": "Kim"
          },
          {
              "id": "Alice",
              "label": "Alice"
          },
          {
              "id": "Hugo",
              "label": "Hugo"
          },
          {
              "id": "Nick",
              "label": "Nick"
          }
      ],
      "hotspots": [
          {"id":"A2T2_L1_EX","x":12,"y":40,"isExample":true,"exampleName":"Hugo"},
          {"id":"A2T2_L1_1","x":18,"y":66},
          {"id":"A2T2_L1_2","x":39,"y":64},
          {"id":"A2T2_L1_3","x":28,"y":46},
          {"id":"A2T2_L1_4","x":56,"y":46},
          {"id":"A2T2_L1_5","x":80,"y":52}
      ]
  },

  auth2_t2_L_p4: {
      "image": "images/scenes/auth2_t2_L_p4.png",
      "title": "Authentic Starters 2 – Test 2 (Listening Part 4 – 6 Toy Ships)",
      "hotspots": [
          {"id":"A2T2_L4_EX","x":14,"y":58,"isExample":true,"exampleColor":"red"},
          {"id":"A2T2_L4_1","x":39,"y":44},
          {"id":"A2T2_L4_2","x":57,"y":66},
          {"id":"A2T2_L4_3","x":25,"y":89},
          {"id":"A2T2_L4_4","x":46,"y":86},
          {"id":"A2T2_L4_5","x":76,"y":74}
      ]
  },

  auth2_t3_L_p1: {
      "image": "images/scenes/auth2_t3_L_p1.png",
      "title": "Authentic Starters 2 – Test 3 (Listening Part 1 – At the Market)",
      "names": [
          {
              "id": "Pat",
              "label": "Pat"
          },
          {
              "id": "Sam",
              "label": "Sam"
          },
          {
              "id": "Anna",
              "label": "Anna"
          },
          {
              "id": "Dan",
              "label": "Dan"
          },
          {
              "id": "Lucy",
              "label": "Lucy"
          },
          {
              "id": "Nick",
              "label": "Nick"
          },
          {
              "id": "Tom",
              "label": "Tom"
          }
      ],
      "hotspots": [
          {"id":"A2T3_L1_EX","x":72,"y":46,"isExample":true,"exampleName":"Hugo"},
          {"id":"A2T3_L1_1","x":21,"y":59},
          {"id":"A2T3_L1_2","x":41,"y":52},
          {"id":"A2T3_L1_3","x":56,"y":59},
          {"id":"A2T3_L1_4","x":70,"y":58},
          {"id":"A2T3_L1_5","x":89,"y":55}
      ]
  },

  auth2_t3_L_p4: {
      "image": "images/scenes/auth2_t3_L_p4.png",
      "title": "Authentic Starters 2 – Test 3 (Listening Part 4 – 6 Teddies)",
      "hotspots": [
          {"id":"A2T3_L4_EX","x":17,"y":63,"isExample":true,"exampleColor":"purple"},
          {"id":"A2T3_L4_1","x":17,"y":25},
          {"id":"A2T3_L4_2","x":84,"y":24},
          {"id":"A2T3_L4_3","x":43,"y":66},
          {"id":"A2T3_L4_4","x":79,"y":64},
          {"id":"A2T3_L4_5","x":62,"y":65}
      ]
  },

  auth3_t1_L_p1: {
      "image": "images/scenes/auth3_t1_L_p1.png",
      "title": "Authentic Starters 3 – Test 1 (Listening Part 1 – Lake House)",
      "names": [
          {"id": "Mark", "label": "Mark"},
          {"id": "Anna", "label": "Anna"},
          {"id": "Dan", "label": "Dan"},
          {"id": "Sue", "label": "Sue"},
          {"id": "Hugo", "label": "Hugo"},
          {"id": "Grace", "label": "Grace"},
          {"id": "Nick", "label": "Nick"}
      ],
      "hotspots": [
          {"id":"A3T1_L1_EX","x":15,"y":58,"isExample":true,"exampleName":"Mark"},
          {"id":"A3T1_L1_1","x":32,"y":74},
          {"id":"A3T1_L1_2","x":41,"y":41},
          {"id":"A3T1_L1_3","x":57,"y":63},
          {"id":"A3T1_L1_4","x":70,"y":44},
          {"id":"A3T1_L1_5","x":88,"y":52}
      ]
  },

  auth3_t1_L_p4: {
      "image": "images/scenes/auth3_t1_L_p4.png",
      "title": "Authentic Starters 3 – Test 1 (Listening Part 4 – 6 Apples)",
      "hotspots": [
          {"id":"A3T1_L4_EX","x":40,"y":44,"isExample":true,"exampleColor":"pink"},
          {"id":"A3T1_L4_1","x":88,"y":35},
          {"id":"A3T1_L4_2","x":72,"y":65},
          {"id":"A3T1_L4_3","x":55,"y":62},
          {"id":"A3T1_L4_4","x":26,"y":36},
          {"id":"A3T1_L4_5","x":65,"y":32}
      ]
  },

  auth3_t2_L_p1: {
      "image": "images/scenes/auth3_t2_L_p1.png",
      "title": "Authentic Starters 3 – Test 2 (Listening Part 1 – School Crossing)",
      "names": [
          {"id": "Dan", "label": "Dan"},
          {"id": "Sam", "label": "Sam"},
          {"id": "Alex", "label": "Alex"},
          {"id": "Pat", "label": "Pat"},
          {"id": "May", "label": "May"},
          {"id": "Anna", "label": "Anna"},
          {"id": "Grace", "label": "Grace"}
      ],
      "hotspots": [
          {"id":"A3T2_L1_EX","x":14,"y":48,"isExample":true,"exampleName":"Anna"},
          {"id":"A3T2_L1_1","x":63,"y":56},
          {"id":"A3T2_L1_2","x":75,"y":54},
          {"id":"A3T2_L1_3","x":42,"y":54},
          {"id":"A3T2_L1_4","x":28,"y":59},
          {"id":"A3T2_L1_5","x":89,"y":64}
      ]
  },

  auth3_t2_L_p4: {
      "image": "images/scenes/auth3_t2_L_p4.png",
      "title": "Authentic Starters 3 – Test 2 (Listening Part 4 – 6 Fish)",
      "hotspots": [
          {"id":"A3T2_L4_EX","x":41,"y":41,"isExample":true,"exampleColor":"red"},
          {"id":"A3T2_L4_1","x":16,"y":65},
          {"id":"A3T2_L4_2","x":36,"y":79},
          {"id":"A3T2_L4_3","x":58,"y":65},
          {"id":"A3T2_L4_4","x":77,"y":79},
          {"id":"A3T2_L4_5","x":64,"y":30}
      ]
  },

  auth3_t3_L_p1: {
      "image": "images/scenes/auth3_t3_L_p1.png",
      "title": "Authentic Starters 3 – Test 3 (Listening Part 1 – Toy Shop)",
      "names": [
          {"id": "Mark", "label": "Mark"},
          {"id": "Anna", "label": "Anna"},
          {"id": "Ben", "label": "Ben"},
          {"id": "Jill", "label": "Jill"},
          {"id": "May", "label": "May"},
          {"id": "Hugo", "label": "Hugo"},
          {"id": "Sue", "label": "Sue"}
      ],
      "hotspots": [
          {"id":"A3T3_L1_EX","x":12,"y":74,"isExample":true,"exampleName":"Anna"},
          {"id":"A3T3_L1_1","x":36,"y":56},
          {"id":"A3T3_L1_2","x":48,"y":54},
          {"id":"A3T3_L1_3","x":65,"y":51},
          {"id":"A3T3_L1_4","x":63,"y":76},
          {"id":"A3T3_L1_5","x":82,"y":53}
      ]
  },

  auth3_t3_L_p4: {
      "image": "images/scenes/auth3_t3_L_p4.png",
      "title": "Authentic Starters 3 – Test 3 (Listening Part 4 – 6 Cakes)",
      "hotspots": [
          {"id":"A3T3_L4_EX","x":80,"y":68,"isExample":true,"exampleColor":"purple"},
          {"id":"A3T3_L4_1","x":43,"y":35},
          {"id":"A3T3_L4_2","x":19,"y":44},
          {"id":"A3T3_L4_3","x":38,"y":62},
          {"id":"A3T3_L4_4","x":76,"y":30},
          {"id":"A3T3_L4_5","x":32,"y":88}
      ]
  },

  auth4_t1_L_p1: {
      "image": "images/scenes/auth4_t1_L_p1.png",
      "title": "Authentic Starters 4 – Test 1 (Listening Part 1 – Beach Picnic)",
      "names": [
          {"id": "Mark", "label": "Mark"},
          {"id": "Sue", "label": "Sue"},
          {"id": "Eva", "label": "Eva"},
          {"id": "Ben", "label": "Ben"},
          {"id": "Alice", "label": "Alice"},
          {"id": "Hugo", "label": "Hugo"},
          {"id": "Kim", "label": "Kim"}
      ],
      "hotspots": [
          {"id":"A4T1_L1_EX","x":29,"y":55,"isExample":true,"exampleName":"Mark"},
          {"id":"A4T1_L1_1","x":64,"y":52},
          {"id":"A4T1_L1_2","x":49,"y":44},
          {"id":"A4T1_L1_3","x":11,"y":56},
          {"id":"A4T1_L1_4","x":55,"y":76},
          {"id":"A4T1_L1_5","x":83,"y":53}
      ]
  },

  auth4_t1_L_p4: {
      "image": "images/scenes/auth4_t1_L_p4.png",
      "title": "Authentic Starters 4 – Test 1 (Listening Part 4)",
      "hotspots": [
          {"id":"A4T1_L4_EX","x":30,"y":18,"isExample":true,"exampleColor":"yellow"},
          {"id":"A4T1_L4_1","x":42,"y":73},
          {"id":"A4T1_L4_2","x":57,"y":45},
          {"id":"A4T1_L4_3","x":74,"y":39},
          {"id":"A4T1_L4_4","x":72,"y":65},
          {"id":"A4T1_L4_5","x":86,"y":62}
      ]
  },

  auth4_t2_L_p1: {
      "image": "images/scenes/auth4_t2_L_p1.png",
      "title": "Authentic Starters 4 – Test 2 (Listening Part 1 – Living Room)",
      "names": [
          {"id": "Sam", "label": "Sam"},
          {"id": "Tom", "label": "Tom"},
          {"id": "Alice", "label": "Alice"},
          {"id": "Grace", "label": "Grace"},
          {"id": "Mark", "label": "Mark"},
          {"id": "May", "label": "May"},
          {"id": "Bill", "label": "Bill"}
      ],
      "hotspots": [
          {"id":"A4T2_L1_EX","x":59,"y":68,"isExample":true,"exampleName":"Sam"},
          {"id":"A4T2_L1_1","x":11,"y":61},
          {"id":"A4T2_L1_2","x":33,"y":28},
          {"id":"A4T2_L1_3","x":40,"y":56},
          {"id":"A4T2_L1_4","x":85,"y":42},
          {"id":"A4T2_L1_5","x":64,"y":48}
      ]
  },

  auth4_t2_L_p4: {
      "image": "images/scenes/auth4_t2_L_p4.png",
      "title": "Authentic Starters 4 – Test 2 (Listening Part 4)",
      "hotspots": [
          {"id":"A4T2_L4_EX","x":53,"y":22,"isExample":true,"exampleColor":"red"},
          {"id":"A4T2_L4_1","x":20,"y":62},
          {"id":"A4T2_L4_2","x":29,"y":77},
          {"id":"A4T2_L4_3","x":43,"y":56},
          {"id":"A4T2_L4_4","x":72,"y":43},
          {"id":"A4T2_L4_5","x":82,"y":47}
      ]
  },

  auth4_t3_L_p1: {
      "image": "images/scenes/auth4_t3_L_p1.png",
      "title": "Authentic Starters 4 – Test 3 (Listening Part 1 – Garden Party)",
      "names": [
          {"id": "Grace", "label": "Grace"},
          {"id": "Ben", "label": "Ben"},
          {"id": "Lucy", "label": "Lucy"},
          {"id": "Eva", "label": "Eva"},
          {"id": "Tom", "label": "Tom"},
          {"id": "Pat", "label": "Pat"},
          {"id": "Hugo", "label": "Hugo"}
      ],
      "hotspots": [
          {"id":"A4T3_L1_EX","x":62,"y":54,"isExample":true,"exampleName":"Grace"},
          {"id":"A4T3_L1_1","x":47,"y":77},
          {"id":"A4T3_L1_2","x":22,"y":65},
          {"id":"A4T3_L1_3","x":87,"y":50},
          {"id":"A4T3_L1_4","x":41,"y":45},
          {"id":"A4T3_L1_5","x":68,"y":36}
      ]
  },

  auth4_t3_L_p4: {
      "image": "images/scenes/auth4_t3_L_p4.png",
      "title": "Authentic Starters 4 – Test 3 (Listening Part 4)",
      "hotspots": [
          {"id":"A4T3_L4_EX","x":47,"y":71,"isExample":true,"exampleColor":"green"},
          {"id":"A4T3_L4_1","x":58,"y":41},
          {"id":"A4T3_L4_2","x":70,"y":56},
          {"id":"A4T3_L4_3","x":35,"y":62},
          {"id":"A4T3_L4_4","x":83,"y":66},
          {"id":"A4T3_L4_5","x":66,"y":86}
      ]
  },

  mock01_L_p1: {
      "image": "images/scenes/mock01_L_p1.png",
      "title": "Mock Test 01 – Collins Test 1 (Listening Part 1 – Birthday Party)",
      "names": [
          {"id": "Alice", "label": "Alice"},
          {"id": "Eva", "label": "Eva"},
          {"id": "Matt", "label": "Matt"},
          {"id": "Nick", "label": "Nick"},
          {"id": "Hugo", "label": "Hugo"},
          {"id": "Grace", "label": "Grace"},
          {"id": "Mark", "label": "Mark"}
      ],
      "hotspots": [
          {"id":"M01_L1_EX","x":15,"y":70,"isExample":true,"exampleName":"Eva"},
          {"id":"M01_L1_1","x":42,"y":34},
          {"id":"M01_L1_2","x":31,"y":49},
          {"id":"M01_L1_3","x":90,"y":56},
          {"id":"M01_L1_4","x":55,"y":52},
          {"id":"M01_L1_5","x":76,"y":51}
      ]
  },

  mock01_L_p4: {
      "image": "images/scenes/mock01_L_p4.png",
      "title": "Mock Test 01 – Collins Test 1 (Listening Part 4 – 6 Robots)",
      "hotspots": [
          {"id":"M01_L4_EX","x":30,"y":84,"isExample":true,"exampleColor":"orange"},
          {"id":"M01_L4_1","x":43,"y":84},
          {"id":"M01_L4_2","x":86,"y":80},
          {"id":"M01_L4_3","x":56,"y":86},
          {"id":"M01_L4_4","x":14,"y":43},
          {"id":"M01_L4_5","x":40,"y":65}
      ]
  },

  mock02_L_p1: {
      "image": "images/scenes/mock02_L_p1.png",
      "title": "Mock Test 02 – Collins Test 2 (Listening Part 1 – Park)",
      "names": [
          {"id": "Kim", "label": "Kim"},
          {"id": "Anna", "label": "Anna"},
          {"id": "Lucy", "label": "Lucy"},
          {"id": "Tom", "label": "Tom"},
          {"id": "Sue", "label": "Sue"},
          {"id": "Bill", "label": "Bill"},
          {"id": "Dan", "label": "Dan"}
      ],
      "hotspots": [
          {"id":"M02_L1_EX","x":35,"y":36,"isExample":true,"exampleName":"Kim"},
          {"id":"M02_L1_1","x":18,"y":49},
          {"id":"M02_L1_2","x":87,"y":36},
          {"id":"M02_L1_3","x":54,"y":42},
          {"id":"M02_L1_4","x":72,"y":49},
          {"id":"M02_L1_5","x":37,"y":61}
      ]
  },

  mock02_L_p4: {
      "image": "images/scenes/mock02_L_p4.png",
      "title": "Mock Test 02 – Collins Test 2 (Listening Part 4 – 6 Beach Balls)",
      "hotspots": [
          {"id":"M02_L4_EX","x":56,"y":47,"isExample":true,"exampleColor":"red"},
          {"id":"M02_L4_1","x":30,"y":48},
          {"id":"M02_L4_2","x":28,"y":82},
          {"id":"M02_L4_3","x":82,"y":60},
          {"id":"M02_L4_4","x":79,"y":76},
          {"id":"M02_L4_5","x":13,"y":39}
      ]
  },

  mock03_L_p1: {
      "image": "images/scenes/mock03_L_p1.png",
      "title": "Mock Test 03 – Collins Test 3 (Listening Part 1 – Park)",
      "names": [
          {"id": "Ben", "label": "Ben"},
          {"id": "Sam", "label": "Sam"},
          {"id": "Ann", "label": "Ann"},
          {"id": "May", "label": "May"},
          {"id": "Alex", "label": "Alex"},
          {"id": "Mark", "label": "Mark"},
          {"id": "Jill", "label": "Jill"}
      ],
      "hotspots": [
          {"id":"M03_L1_EX","x":14,"y":62,"isExample":true,"exampleName":"Ben"},
          {"id":"M03_L1_1","x":28,"y":55},
          {"id":"M03_L1_2","x":44,"y":59},
          {"id":"M03_L1_3","x":72,"y":72},
          {"id":"M03_L1_4","x":58,"y":49},
          {"id":"M03_L1_5","x":84,"y":44}
      ]
  },

  mock03_L_p4: {
      "image": "images/scenes/mock03_L_p4.png",
      "title": "Mock Test 03 – Collins Test 3 (Listening Part 4 – 6 Socks)",
      "hotspots": [
          {"id":"M03_L4_EX","x":29,"y":77,"isExample":true,"exampleColor":"blue"},
          {"id":"M03_L4_1","x":52,"y":81},
          {"id":"M03_L4_2","x":38,"y":63},
          {"id":"M03_L4_3","x":53,"y":50},
          {"id":"M03_L4_4","x":79,"y":55},
          {"id":"M03_L4_5","x":71,"y":66}
      ]
  },

  mock04_L_p1: {
      "image": "images/scenes/mock04_L_p1.png",
      "title": "Mock Test 04 – PLUS Test 1 (Listening Part 1 – Beach)",
      "names": [
          {"id": "Alex", "label": "Alex"},
          {"id": "Lucy", "label": "Lucy"},
          {"id": "Sam", "label": "Sam"},
          {"id": "Eva", "label": "Eva"},
          {"id": "Hugo", "label": "Hugo"},
          {"id": "Sue", "label": "Sue"},
          {"id": "Tom", "label": "Tom"}
      ],
      "hotspots": [
          {"id":"M04_L1_EX","x":16,"y":77,"isExample":true,"exampleName":"Alex"},
          {"id":"M04_L1_1","x":35,"y":36},
          {"id":"M04_L1_2","x":40,"y":62},
          {"id":"M04_L1_3","x":63,"y":52},
          {"id":"M04_L1_4","x":53,"y":76},
          {"id":"M04_L1_5","x":84,"y":62}
      ]
  },

  mock04_L_p4: {
      "image": "images/scenes/mock04_L_p4.png",
      "title": "Mock Test 04 – PLUS Test 1 (Listening Part 4 – 6 Frogs)",
      "hotspots": [
          {"id":"M04_L4_EX","x":13,"y":70,"isExample":true,"exampleColor":"yellow"},
          {"id":"M04_L4_1","x":25,"y":63},
          {"id":"M04_L4_2","x":51,"y":63},
          {"id":"M04_L4_3","x":47,"y":83},
          {"id":"M04_L4_4","x":77,"y":80},
          {"id":"M04_L4_5","x":88,"y":78}
      ]
  },

  mock05_L_p1: {
      "image": "images/scenes/mock05_L_p1.png",
      "title": "Mock Test 05 – PLUS Test 2 (Listening Part 1 – Park & Street)",
      "names": [
          {"id": "Alice", "label": "Alice"},
          {"id": "Nick", "label": "Nick"},
          {"id": "Grace", "label": "Grace"},
          {"id": "Ben", "label": "Ben"},
          {"id": "Anna", "label": "Anna"},
          {"id": "Mark", "label": "Mark"},
          {"id": "Kim", "label": "Kim"}
      ],
      "hotspots": [
          {"id":"M05_L1_EX","x":17,"y":51,"isExample":true,"exampleName":"Alice"},
          {"id":"M05_L1_1","x":44,"y":52},
          {"id":"M05_L1_2","x":76,"y":52},
          {"id":"M05_L1_3","x":27,"y":74},
          {"id":"M05_L1_4","x":60,"y":62},
          {"id":"M05_L1_5","x":88,"y":52}
      ]
  },

  mock05_L_p4: {
      "image": "images/scenes/mock05_L_p4.png",
      "title": "Mock Test 05 – PLUS Test 2 (Listening Part 4 – 6 Hats)",
      "hotspots": [
          {"id":"M05_L4_EX","x":16,"y":46,"isExample":true,"exampleColor":"purple"},
          {"id":"M05_L4_1","x":37,"y":17},
          {"id":"M05_L4_2","x":44,"y":71},
          {"id":"M05_L4_3","x":70,"y":26},
          {"id":"M05_L4_4","x":68,"y":63},
          {"id":"M05_L4_5","x":87,"y":52}
      ]
  },

  mock06_L_p1: {
      "image": "images/scenes/mock06_L_p1.png",
      "title": "Mock Test 06 – PLUS Test 3 (Listening Part 1 – Living Room)",
      "names": [
          {"id": "Bill", "label": "Bill"},
          {"id": "Pat", "label": "Pat"},
          {"id": "Tom", "label": "Tom"},
          {"id": "May", "label": "May"},
          {"id": "Matt", "label": "Matt"},
          {"id": "Jill", "label": "Jill"},
          {"id": "Dan", "label": "Dan"}
      ],
      "hotspots": [
          {"id":"M06_L1_EX","x":88,"y":49,"isExample":true,"exampleName":"Bill"},
          {"id":"M06_L1_1","x":42,"y":47},
          {"id":"M06_L1_2","x":30,"y":74},
          {"id":"M06_L1_3","x":12,"y":56},
          {"id":"M06_L1_4","x":79,"y":58},
          {"id":"M06_L1_5","x":57,"y":46}
      ]
  },

  mock06_L_p4: {
      "image": "images/scenes/mock06_L_p4.png",
      "title": "Mock Test 06 – PLUS Test 3 (Listening Part 4 – 6 Fish)",
      "hotspots": [
          {"id":"M06_L4_EX","x":28,"y":86,"isExample":true,"exampleColor":"red"},
          {"id":"M06_L4_1","x":71,"y":83},
          {"id":"M06_L4_2","x":14,"y":52},
          {"id":"M06_L4_3","x":26,"y":63},
          {"id":"M06_L4_4","x":45,"y":76},
          {"id":"M06_L4_5","x":60,"y":53}
      ]
  },

  final_L_p1: {
      "image": "images/scenes/mock05_L_p1.png",
      "title": "Final Test – Practice Tests PLUS (Listening Part 1 – Park & Street)",
      "names": [
          {"id": "Alice", "label": "Alice"},
          {"id": "Nick", "label": "Nick"},
          {"id": "Grace", "label": "Grace"},
          {"id": "Ben", "label": "Ben"},
          {"id": "Anna", "label": "Anna"},
          {"id": "Mark", "label": "Mark"},
          {"id": "Kim", "label": "Kim"}
      ],
      "hotspots": [
          {"id":"FIN_L1_EX","x":17,"y":51,"isExample":true,"exampleName":"Alice"},
          {"id":"FIN_L1_1","x":44,"y":52},
          {"id":"FIN_L1_2","x":76,"y":52},
          {"id":"FIN_L1_3","x":27,"y":74},
          {"id":"FIN_L1_4","x":60,"y":62},
          {"id":"FIN_L1_5","x":88,"y":52}
      ]
  },

  final_L_p4: {
      "image": "images/scenes/mock05_L_p4.png",
      "title": "Final Test – Practice Tests PLUS (Listening Part 4 – 6 Hats)",
      "hotspots": [
          {"id":"FIN_L4_EX","x":16,"y":46,"isExample":true,"exampleColor":"purple"},
          {"id":"FIN_L4_1","x":37,"y":17},
          {"id":"FIN_L4_2","x":44,"y":71},
          {"id":"FIN_L4_3","x":70,"y":26},
          {"id":"FIN_L4_4","x":68,"y":63},
          {"id":"FIN_L4_5","x":87,"y":52}
      ]
  }
};

window.SceneRenderer = (function () {
  const PALETTE_COLORS = [
    { id: "red", label: "Đỏ", hex: "#ef4444" },
    { id: "yellow", label: "Vàng", hex: "#facc15" },
    { id: "brown", label: "Nâu", hex: "#a16207" },
    { id: "pink", label: "Hồng", hex: "#f472b6" },
    { id: "grey", label: "Xám", hex: "#94a3b8" },
    { id: "blue", label: "Xanh dương", hex: "#3b82f6" },
    { id: "green", label: "Xanh lá", hex: "#22c55e" },
    { id: "purple", label: "Tím", hex: "#a855f7" },
    { id: "orange", label: "Cam", hex: "#fb923c" },
    { id: "white", label: "Tẩy", hex: "#ffffff" }
  ];

  function colorHex(cid) {
    const f = PALETTE_COLORS.find(c => c.id === cid);
    return f ? f.hex : "#ffffff";
  }

  /**
   * Listening Part 1: Chấm tròn đồng nhất (ẩn số 1..5 khi làm bài, chỉ hiện số & đúng/sai sau khi Nộp/Chấm điểm)
   */
  function mountPart1Scene(containerEl, sceneKey, idPrefix, savedMatches, checkState, hideHints, onChange, options) {
    const revealNumbers = !!(options && options.revealNumbers);
    const cfg = window.SCENE_HOTSPOTS[sceneKey] || window.SCENE_HOTSPOTS.park_L_p1;
    const names = cfg.names || [];
    let numCounter = 0;
    const hotspots = (cfg.hotspots || []).map(h => {
      if (h.isExample) return { ...h, qid: h.id, numLabel: "★" };
      numCounter++;
      return { ...h, qid: idPrefix ? `${idPrefix}_${numCounter}` : h.id, numLabel: String(numCounter) };
    });

    const matches = { ...(savedMatches || {}) };
    const history = [];
    let selectedNameId = null;
    let selectedPinId = null;
    let imgMissing = false;
    let resizeObs = null;

    function redrawLines() {
      const area = containerEl.querySelector(".scene-connect-area");
      const svg = containerEl.querySelector(".scene-lines-overlay");
      if (!area || !svg) return;
      const areaRect = area.getBoundingClientRect();
      if (!areaRect.width || !areaRect.height) return;

      svg.setAttribute("viewBox", `0 0 ${areaRect.width} ${areaRect.height}`);
      const lines = [];

      hotspots.forEach(h => {
        const nid = h.isExample ? h.exampleName : matches[h.qid];
        if (!nid) return;
        const nameEl = area.querySelector(`.name-chip-btn[data-nid="${nid}"]`);
        const pinEl = area.querySelector(`.hotspot-pin[data-qid="${h.qid}"]`);
        if (!nameEl || !pinEl) return;

        const nr = nameEl.getBoundingClientRect();
        const pr = pinEl.getBoundingClientRect();

        const x1 = nr.left + nr.width / 2 - areaRect.left;
        const y1 = nr.top + nr.height / 2 - areaRect.top;
        const x2 = pr.left + pr.width / 2 - areaRect.left;
        const y2 = pr.top + pr.height / 2 - areaRect.top;

        const st = revealNumbers && checkState ? checkState[h.qid] : null;
        const stroke = h.isExample ? "#64748b" : st === "correct" ? "#16a34a" : st === "wrong" ? "#dc2626" : "#2563eb";
        const dash = h.isExample ? `stroke-dasharray="6 4"` : "";
        lines.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${stroke}" stroke-width="3.2" stroke-linecap="round" ${dash} />`);
      });

      svg.innerHTML = lines.join("");
    }

    function draw() {
      if (resizeObs) { try { resizeObs.disconnect(); } catch {} }
      const topNames = names.slice(0, Math.ceil(names.length / 2));
      const botNames = names.slice(Math.ceil(names.length / 2));

      containerEl.innerHTML = `
        <div class="scene-box">
          <div class="svg-toolbar">
            <span class="svg-guide">👆 Bấm chọn <b>Tên ↔ Chấm tròn trên tranh</b> theo chiều nào cũng được để nối dây!</span>
            <div class="btn-row">
              <button type="button" class="btn btn-outline btn-xs" id="sc-undo">↩ Hoàn tác</button>
              <button type="button" class="btn btn-outline btn-xs" id="sc-clear">🗑 Xóa dây</button>
            </div>
          </div>

          <div class="scene-connect-area">
            <svg class="scene-lines-overlay" preserveAspectRatio="none"></svg>

            <div class="name-chips-row">
              ${topNames.map(n => renderNameChip(n)).join("")}
            </div>

            <div class="scene-stage">
              ${imgMissing ? `
                <div class="scene-placeholder">
                  <div class="ph-icon">🖼️</div>
                  <div><b>Chưa có ảnh 2D:</b> <code>${cfg.image}</code></div>
                </div>
              ` : `<img src="${cfg.image}" alt="${cfg.title}" class="scene-bg-img" id="sc-bg-img">`}

              ${hotspots.map(h => {
                const matched = h.isExample ? h.exampleName : matches[h.qid];
                const isPicking = selectedPinId === h.qid;
                const st = revealNumbers && checkState ? checkState[h.qid] : null;
                const cls = isPicking ? "hs-picking" : st === "correct" ? "hs-ok" : st === "wrong" ? "hs-err" : matched ? "hs-active" : "";
                const pinText = h.isExample ? "★" : (revealNumbers ? h.numLabel : "");
                const pinAria = h.isExample ? "Câu ví dụ" : (revealNumbers ? `Điểm ${h.numLabel}` : "Chấm tròn trên tranh");
                return `
                  <button type="button" class="hotspot-pin hotspot-circle ${cls} ${h.isExample ? "hs-example" : ""}"
                    data-qid="${h.qid}" style="left:${h.x}%;top:${h.y}%;" aria-label="${pinAria}">
                    <span class="hs-num">${pinText}</span>
                  </button>
                `;
              }).join("")}
            </div>

            <div class="name-chips-row">
              ${botNames.map(n => renderNameChip(n)).join("")}
            </div>
          </div>
        </div>
      `;

      const bgImg = containerEl.querySelector("#sc-bg-img");
      if (bgImg) {
        bgImg.onload = redrawLines;
        bgImg.onerror = () => { imgMissing = true; draw(); };
      }

      const area = containerEl.querySelector(".scene-connect-area");
      if (area && typeof ResizeObserver !== "undefined") {
        resizeObs = new ResizeObserver(() => requestAnimationFrame(redrawLines));
        resizeObs.observe(area);
      }
      requestAnimationFrame(redrawLines);

      function connectPair(qid, nid) {
        Object.keys(matches).forEach(k => { if (matches[k] === nid) delete matches[k]; });
        matches[qid] = nid;
        history.push(qid);
        selectedNameId = null;
        selectedPinId = null;
        if (onChange) onChange({ ...matches });
        draw();
      }

      containerEl.querySelectorAll(".name-chip-btn").forEach(btn => {
        btn.onclick = () => {
          const nid = btn.dataset.nid;
          if (selectedPinId) {
            // Chiều ngược: Bé bấm nút số (1-5) trước -> giờ bấm Tên nhân vật -> tự nối dây ngay!
            connectPair(selectedPinId, nid);
            return;
          }
          selectedNameId = selectedNameId === nid ? null : nid;
          draw();
        };
      });

      containerEl.querySelectorAll(".hotspot-pin").forEach(btn => {
        btn.onclick = () => {
          if (btn.classList.contains("hs-example")) return;
          const qid = btn.dataset.qid;
          if (selectedNameId) {
            // Chiều xuôi: Bé bấm Tên nhân vật trước -> giờ bấm nút số -> tự nối dây ngay!
            connectPair(qid, selectedNameId);
            return;
          }
          // Không báo alert nữa! Chọn/bỏ chọn nút số mượt mà để bé bấm tiếp Tên nhân vật
          selectedPinId = selectedPinId === qid ? null : qid;
          draw();
        };
      });

      containerEl.querySelector("#sc-undo").onclick = () => {
        const last = history.pop();
        if (last) {
          delete matches[last];
          selectedNameId = null;
          selectedPinId = null;
          if (onChange) onChange({ ...matches });
          draw();
        }
      };

      containerEl.querySelector("#sc-clear").onclick = () => {
        Object.keys(matches).forEach(k => delete matches[k]);
        history.length = 0;
        selectedNameId = null;
        selectedPinId = null;
        if (onChange) onChange({ ...matches });
        draw();
      };
    }

    function renderNameChip(n) {
      const isUsed = Object.values(matches).includes(n.id) || hotspots.some(h => h.isExample && h.exampleName === n.id);
      const isActive = selectedNameId === n.id;
      return `<button type="button" class="name-chip-btn ${isActive ? "active" : isUsed ? "used" : ""}" data-nid="${n.id}">${n.label}</button>`;
    }

    draw();
  }

  /**
   * Listening Part 4: Ảnh 2D nét đen nền trắng + Bảng màu + Nút tròn đánh số gọn gàng (không chữ che tranh)
   */
  function mountPart4Scene(containerEl, sceneKey, idPrefix, savedColours, checkState, hideHints, onChange) {
    const cfg = window.SCENE_HOTSPOTS[sceneKey] || window.SCENE_HOTSPOTS.livingroom_L_p4;
    let numCounter = 0;
    const hotspots = (cfg.hotspots || []).map(h => {
      if (h.isExample) return { ...h, qid: h.id, numLabel: "★" };
      numCounter++;
      return { ...h, qid: idPrefix ? `${idPrefix}_${numCounter}` : h.id, numLabel: String(numCounter) };
    });

    const colours = { ...(savedColours || {}) };
    let activeColor = PALETTE_COLORS[0];
    let imgMissing = false;

    function draw() {
      containerEl.innerHTML = `
        <div class="scene-box">
          <div class="svg-toolbar">
            <span class="svg-guide">🎨 Chọn màu ở bảng bên dưới → bấm trực tiếp vào <b>nút số (1–5)</b> trên tranh để tô màu!</span>
            <button type="button" class="btn btn-outline btn-xs" id="sc4-clear">🗑 Xóa màu</button>
          </div>

          <div class="palette-bar">
            ${PALETTE_COLORS.map(c => `
              <button type="button" class="pal-btn ${activeColor.id === c.id ? "active" : ""}" data-cid="${c.id}">
                <span class="pal-dot" style="background:${c.hex};"></span>
                <span>${c.id === "white" ? "Tẩy" : c.id}</span>
              </button>
            `).join("")}
          </div>

          <div class="scene-stage scene-stage-bw">
            ${imgMissing ? `
              <div class="scene-placeholder">
                <div class="ph-icon">🎨</div>
                <div><b>Chưa có ảnh tô màu 2D:</b> <code>${cfg.image}</code></div>
              </div>
            ` : `<img src="${cfg.image}" alt="${cfg.title}" class="scene-bg-img" id="sc4-bg-img">`}

            ${hotspots.map(h => {
              const curCol = h.isExample ? h.exampleColor : (colours[h.qid] || "");
              const fillHex = curCol ? colorHex(curCol) : "#ffffff";
              const st = checkState && checkState[h.qid];
              const cls = st === "correct" ? "hs-ok" : st === "wrong" ? "hs-err" : "";
              const darkText = !curCol || ["white", "yellow", "pink", "orange"].includes(curCol);
              return `
                <button type="button" class="colour-pin colour-circle ${cls} ${h.isExample ? "hs-example" : ""}"
                  data-qid="${h.qid}" style="left:${h.x}%;top:${h.y}%;background:${fillHex};color:${darkText ? "#0f172a" : "#ffffff"};"
                  aria-label="Tô màu điểm ${h.numLabel}">
                  <span>${h.numLabel}</span>
                </button>
              `;
            }).join("")}
          </div>
        </div>
      `;

      const bgImg = containerEl.querySelector("#sc4-bg-img");
      if (bgImg) {
        bgImg.onerror = () => { imgMissing = true; draw(); };
      }

      containerEl.querySelectorAll(".pal-btn").forEach(btn => {
        btn.onclick = () => {
          activeColor = PALETTE_COLORS.find(c => c.id === btn.dataset.cid) || PALETTE_COLORS[0];
          draw();
        };
      });

      containerEl.querySelectorAll(".colour-pin").forEach(btn => {
        btn.onclick = () => {
          if (btn.classList.contains("hs-example")) return;
          const qid = btn.dataset.qid;
          if (activeColor.id === "white") delete colours[qid];
          else colours[qid] = activeColor.id;
          if (onChange) onChange({ ...colours });
          draw();
        };
      });

      containerEl.querySelector("#sc4-clear").onclick = () => {
        Object.keys(colours).forEach(k => delete colours[k]);
        if (onChange) onChange({ ...colours });
        draw();
      };
    }

    draw();
  }

  function renderSceneImageBox(imagePath, caption) {
    if (!imagePath) return "";
    return `
      <div class="rw-scene-wrap">
        <img src="${imagePath}" alt="${caption || ""}" class="rw-scene-img"
          onerror="this.outerHTML='<div class=\\'scene-placeholder-sm\\'>🖼️ Khung ảnh 2D: <code>${imagePath}</code></div>'">
        ${caption ? `<div class="muted" style="text-align:center;margin-top:6px;">${caption}</div>` : ""}
      </div>
    `;
  }

  return {
    PALETTE_COLORS,
    mountPart1Scene,
    mountPart4Scene,
    renderSceneImageBox
  };
})();
