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
      { id: "ST1_L1_EX", x: 14, y: 61, isExample: true, exampleName: "Nick" },
      { id: "ST1_L1_1", x: 59, y: 68 },
      { id: "ST1_L1_2", x: 49, y: 74 },
      { id: "ST1_L1_3", x: 28, y: 83 },
      { id: "ST1_L1_4", x: 82, y: 77 },
      { id: "ST1_L1_5", x: 71, y: 53 }
    ]
  },

  succeed_t1_L_p4: {
    image: "images/scenes/succeed_t1_L_p4.png",
    title: "Succeed in Starters – Test 1 (Listening Part 4 – 6 Cats)",
    hotspots: [
      { id: "ST1_L4_EX", x: 21, y: 71, isExample: true, exampleColor: "red" },
      { id: "ST1_L4_1", x: 93, y: 47 },
      { id: "ST1_L4_2", x: 76, y: 85 },
      { id: "ST1_L4_3", x: 11, y: 58 },
      { id: "ST1_L4_4", x: 40, y: 57 },
      { id: "ST1_L4_5", x: 54, y: 65 }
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
      { id: "ST2_L1_EX", x: 16, y: 74, isExample: true, exampleName: "Sam" },
      { id: "ST2_L1_1", x: 32, y: 56 },
      { id: "ST2_L1_2", x: 42, y: 75 },
      { id: "ST2_L1_3", x: 59, y: 79 },
      { id: "ST2_L1_4", x: 66, y: 51 },
      { id: "ST2_L1_5", x: 90, y: 63 }
    ]
  },

  succeed_t2_L_p4: {
    image: "images/scenes/succeed_t2_L_p4.png",
    title: "Succeed in Starters – Test 2 (Listening Part 4 – 6 Socks)",
    hotspots: [
      { id: "ST2_L4_EX", x: 21, y: 32, isExample: true, exampleColor: "orange" },
      { id: "ST2_L4_1", x: 31, y: 48 },
      { id: "ST2_L4_2", x: 27, y: 84 },
      { id: "ST2_L4_3", x: 66, y: 36 },
      { id: "ST2_L4_4", x: 90, y: 54 },
      { id: "ST2_L4_5", x: 66, y: 74 }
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
      { id: "ST3_L1_EX", x: 80, y: 67, isExample: true, exampleName: "Tom" },
      { id: "ST3_L1_1", x: 21, y: 75 },
      { id: "ST3_L1_2", x: 39, y: 37 },
      { id: "ST3_L1_3", x: 55, y: 44 },
      { id: "ST3_L1_4", x: 82, y: 31 },
      { id: "ST3_L1_5", x: 68, y: 66 }
    ]
  },

  succeed_t3_L_p4: {
    image: "images/scenes/succeed_t3_L_p4.png",
    title: "Succeed in Starters – Test 3 (Listening Part 4 – 6 Clocks)",
    hotspots: [
      { id: "ST3_L4_EX", x: 15, y: 48, isExample: true, exampleColor: "green" },
      { id: "ST3_L4_1", x: 37, y: 28 },
      { id: "ST3_L4_2", x: 39, y: 86 },
      { id: "ST3_L4_3", x: 42, y: 49 },
      { id: "ST3_L4_4", x: 65, y: 43 },
      { id: "ST3_L4_5", x: 92, y: 50 }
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
      { id: "ST4_L1_EX", x: 77, y: 56, isExample: true, exampleName: "Alice" },
      { id: "ST4_L1_1", x: 65, y: 56 },
      { id: "ST4_L1_2", x: 57, y: 67 },
      { id: "ST4_L1_3", x: 12, y: 67 },
      { id: "ST4_L1_4", x: 48, y: 46 },
      { id: "ST4_L1_5", x: 37, y: 80 }
    ]
  },

  succeed_t4_L_p4: {
    image: "images/scenes/succeed_t4_L_p4.png",
    title: "Succeed in Starters – Test 4 (Listening Part 4 – 6 Pears)",
    hotspots: [
      { id: "ST4_L4_EX", x: 63, y: 76, isExample: true, exampleColor: "blue" },
      { id: "ST4_L4_1", x: 20, y: 77 },
      { id: "ST4_L4_2", x: 42, y: 66 },
      { id: "ST4_L4_3", x: 48, y: 92 },
      { id: "ST4_L4_4", x: 54, y: 51 },
      { id: "ST4_L4_5", x: 27, y: 56 }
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
      { id: "ST5_L1_EX", x: 87, y: 55, isExample: true, exampleName: "Bill" },
      { id: "ST5_L1_1", x: 14, y: 57 },
      { id: "ST5_L1_2", x: 29, y: 60 },
      { id: "ST5_L1_3", x: 43, y: 55 },
      { id: "ST5_L1_4", x: 58, y: 57 },
      { id: "ST5_L1_5", x: 72, y: 59 }
    ]
  },

  succeed_t5_L_p4: {
    image: "images/scenes/succeed_t5_L_p4.png",
    title: "Succeed in Starters – Test 5 (Listening Part 4 – 6 Flowers)",
    hotspots: [
      { id: "ST5_L4_EX", x: 90, y: 47, isExample: true, exampleColor: "pink" },
      { id: "ST5_L4_1", x: 36, y: 51 },
      { id: "ST5_L4_2", x: 50, y: 59 },
      { id: "ST5_L4_3", x: 13, y: 63 },
      { id: "ST5_L4_4", x: 66, y: 73 },
      { id: "ST5_L4_5", x: 56, y: 23 }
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
      { id: "ST6_L1_EX", x: 90, y: 49, isExample: true, exampleName: "Dan" },
      { id: "ST6_L1_1", x: 12, y: 59 },
      { id: "ST6_L1_2", x: 34, y: 65 },
      { id: "ST6_L1_3", x: 44, y: 53 },
      { id: "ST6_L1_4", x: 57, y: 55 },
      { id: "ST6_L1_5", x: 72, y: 62 }
    ]
  },

  succeed_t6_L_p4: {
    image: "images/scenes/succeed_t6_L_p4.png",
    title: "Succeed in Starters – Test 6 (Listening Part 4 – 6 Monkeys)",
    hotspots: [
      { id: "ST6_L4_EX", x: 40, y: 41, isExample: true, exampleColor: "brown" },
      { id: "ST6_L4_1", x: 13, y: 59 },
      { id: "ST6_L4_2", x: 27, y: 54 },
      { id: "ST6_L4_3", x: 36, y: 73 },
      { id: "ST6_L4_4", x: 57, y: 76 },
      { id: "ST6_L4_5", x: 79, y: 76 }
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
      { id: "ST7_L1_EX", x: 87, y: 68, isExample: true, exampleName: "Bill" },
      { id: "ST7_L1_1", x: 14, y: 73 },
      { id: "ST7_L1_2", x: 31, y: 85 },
      { id: "ST7_L1_3", x: 43, y: 71 },
      { id: "ST7_L1_4", x: 59, y: 73 },
      { id: "ST7_L1_5", x: 75, y: 86 }
    ]
  },

  succeed_t7_L_p4: {
    image: "images/scenes/succeed_t7_L_p4.png",
    title: "Succeed in Starters – Test 7 (Listening Part 4 – 6 Toy Cars)",
    hotspots: [
      { id: "ST7_L4_EX", x: 71, y: 23, isExample: true, exampleColor: "blue" },
      { id: "ST7_L4_1", x: 14, y: 85 },
      { id: "ST7_L4_2", x: 37, y: 86 },
      { id: "ST7_L4_3", x: 48, y: 59 },
      { id: "ST7_L4_4", x: 71, y: 86 },
      { id: "ST7_L4_5", x: 84, y: 73 }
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
      { id: "ST8_L1_EX", x: 88, y: 57, isExample: true, exampleName: "Ben" },
      { id: "ST8_L1_1", x: 11, y: 56 },
      { id: "ST8_L1_2", x: 35, y: 47 },
      { id: "ST8_L1_3", x: 49, y: 69 },
      { id: "ST8_L1_4", x: 61, y: 46 },
      { id: "ST8_L1_5", x: 74, y: 53 }
    ]
  },

  succeed_t8_L_p4: {
    image: "images/scenes/succeed_t8_L_p4.png",
    title: "Succeed in Starters – Test 8 (Listening Part 4 – 6 Birds)",
    hotspots: [
      { id: "ST8_L4_EX", x: 19, y: 46, isExample: true, exampleColor: "brown" },
      { id: "ST8_L4_1", x: 25, y: 55 },
      { id: "ST8_L4_2", x: 59, y: 51 },
      { id: "ST8_L4_3", x: 66, y: 64 },
      { id: "ST8_L4_4", x: 47, y: 83 },
      { id: "ST8_L4_5", x: 78, y: 83 }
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
      { id: "A1T1_L1_EX", x: 14, y: 75, isExample: true, exampleName: "Mark" },
      { id: "A1T1_L1_1", x: 28, y: 49 },
      { id: "A1T1_L1_2", x: 41, y: 49 },
      { id: "A1T1_L1_3", x: 56, y: 61 },
      { id: "A1T1_L1_4", x: 69, y: 45 },
      { id: "A1T1_L1_5", x: 86, y: 64 }
    ]
  },

  auth1_t1_L_p4: {
    image: "images/scenes/auth1_t1_L_p4.png",
    title: "Authentic Starters 1 – Test 1 (Listening Part 4 – 6 Cakes)",
    hotspots: [
      { id: "A1T1_L4_EX", x: 64, y: 27, isExample: true, exampleColor: "brown" },
      { id: "A1T1_L4_1", x: 44, y: 58 },
      { id: "A1T1_L4_2", x: 23, y: 65 },
      { id: "A1T1_L4_3", x: 73, y: 77 },
      { id: "A1T1_L4_4", x: 56, y: 69 },
      { id: "A1T1_L4_5", x: 88, y: 46 }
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
      { id: "A1T2_L1_EX", x: 40, y: 67, isExample: true, exampleName: "Tom" },
      { id: "A1T2_L1_1", x: 24, y: 72 },
      { id: "A1T2_L1_2", x: 90, y: 54 },
      { id: "A1T2_L1_3", x: 20, y: 50 },
      { id: "A1T2_L1_4", x: 76, y: 31 },
      { id: "A1T2_L1_5", x: 74, y: 70 }
    ]
  },

  auth1_t2_L_p4: {
    image: "images/scenes/auth1_t2_L_p4.png",
    title: "Authentic Starters 1 – Test 2 (Listening Part 4 – 6 Toy Cars)",
    hotspots: [
      { id: "A1T2_L4_EX", x: 31, y: 72, isExample: true, exampleColor: "brown" },
      { id: "A1T2_L4_1", x: 83, y: 48 },
      { id: "A1T2_L4_2", x: 19, y: 78 },
      { id: "A1T2_L4_3", x: 51, y: 61 },
      { id: "A1T2_L4_4", x: 65, y: 62 },
      { id: "A1T2_L4_5", x: 82, y: 69 }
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
      { id: "A1T3_L1_EX", x: 17, y: 55, isExample: true, exampleName: "Hugo" },
      { id: "A1T3_L1_1", x: 31, y: 43 },
      { id: "A1T3_L1_2", x: 40, y: 68 },
      { id: "A1T3_L1_3", x: 90, y: 63 },
      { id: "A1T3_L1_4", x: 58, y: 71 },
      { id: "A1T3_L1_5", x: 71, y: 61 }
    ]
  },

  auth1_t3_L_p4: {
    image: "images/scenes/auth1_t3_L_p4.png",
    title: "Authentic Starters 1 – Test 3 (Listening Part 4 – 6 Birds)",
    hotspots: [
      { id: "A1T3_L4_EX", x: 87, y: 53, isExample: true, exampleColor: "blue" },
      { id: "A1T3_L4_1", x: 24, y: 63 },
      { id: "A1T3_L4_2", x: 68, y: 59 },
      { id: "A1T3_L4_3", x: 41, y: 72 },
      { id: "A1T3_L4_4", x: 24, y: 90 },
      { id: "A1T3_L4_5", x: 64, y: 23 }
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
      { id: "L1_EX", x: 15, y: 57, isExample: true, exampleName: "Eva" },
      { id: "L1_1", x: 58, y: 53 },
      { id: "L1_2", x: 84, y: 71 },
      { id: "L1_3", x: 30, y: 39 },
      { id: "L1_4", x: 44, y: 51 },
      { id: "L1_5", x: 72, y: 57 }
    ]
  },

  mock01_L_p4: {
    image: "images/scenes/mock01_L_p4.png",
    title: "Phòng khách tô màu Robot (Mock Test 01 – Part 4)",
    hotspots: [
      { id: "L4_EX", x: 14, y: 71, isExample: true, exampleColor: "orange" },
      { id: "L4_1", x: 50, y: 71 },
      { id: "L4_2", x: 80, y: 41 },
      { id: "L4_3", x: 32, y: 81 },
      { id: "L4_4", x: 22, y: 29 },
      { id: "L4_5", x: 50, y: 41 }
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
      { id: "P1_EX", x: 14, y: 55, isExample: true, exampleName: "Sue" },
      { id: "P1_1", x: 32, y: 69 },
      { id: "P1_2", x: 48, y: 43 },
      { id: "P1_3", x: 66, y: 39 },
      { id: "P1_4", x: 84, y: 57 },
      { id: "P1_5", x: 62, y: 77 }
    ]
  },

  livingroom_L_p4: {
    image: "images/scenes/livingroom_L_p4.png",
    title: "Phòng khách tô màu (Listening Part 4)",
    hotspots: [
      { id: "P4_EX", x: 14, y: 71, isExample: true, exampleColor: "orange" },
      { id: "P4_1", x: 50, y: 71 },
      { id: "P4_2", x: 80, y: 41 },
      { id: "P4_3", x: 32, y: 81 },
      { id: "P4_4", x: 22, y: 29 },
      { id: "P4_5", x: 50, y: 41 }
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
          {"id":"A2T1_L1_EX","x":73,"y":60,"isExample":true,"exampleName":"Alice"},
          {"id":"A2T1_L1_1","x":33,"y":61},
          {"id":"A2T1_L1_2","x":46,"y":47},
          {"id":"A2T1_L1_3","x":13,"y":65},
          {"id":"A2T1_L1_4","x":60,"y":45},
          {"id":"A2T1_L1_5","x":88,"y":48}
      ]
  },

  auth2_t1_L_p4: {
      "image": "images/scenes/auth2_t1_L_p4.png",
      "title": "Authentic Starters 2 – Test 1 (Listening Part 4 – 6 Cakes)",
      "hotspots": [
          {"id":"A2T1_L4_EX","x":54,"y":65,"isExample":true,"exampleColor":"yellow"},
          {"id":"A2T1_L4_1","x":70,"y":55},
          {"id":"A2T1_L4_2","x":73,"y":28},
          {"id":"A2T1_L4_3","x":28,"y":39},
          {"id":"A2T1_L4_4","x":16,"y":76},
          {"id":"A2T1_L4_5","x":38,"y":47}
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
          {"id":"A2T2_L1_EX","x":12,"y":45,"isExample":true,"exampleName":"Hugo"},
          {"id":"A2T2_L1_1","x":18,"y":71},
          {"id":"A2T2_L1_2","x":39,"y":69},
          {"id":"A2T2_L1_3","x":28,"y":51},
          {"id":"A2T2_L1_4","x":56,"y":51},
          {"id":"A2T2_L1_5","x":80,"y":57}
      ]
  },

  auth2_t2_L_p4: {
      "image": "images/scenes/auth2_t2_L_p4.png",
      "title": "Authentic Starters 2 – Test 2 (Listening Part 4 – 6 Toy Ships)",
      "hotspots": [
          {"id":"A2T2_L4_EX","x":14,"y":61,"isExample":true,"exampleColor":"red"},
          {"id":"A2T2_L4_1","x":39,"y":47},
          {"id":"A2T2_L4_2","x":57,"y":69},
          {"id":"A2T2_L4_3","x":28,"y":89},
          {"id":"A2T2_L4_4","x":49,"y":86},
          {"id":"A2T2_L4_5","x":76,"y":77}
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
          {"id":"A2T3_L1_EX","x":72,"y":51,"isExample":true,"exampleName":"Hugo"},
          {"id":"A2T3_L1_1","x":21,"y":64},
          {"id":"A2T3_L1_2","x":41,"y":57},
          {"id":"A2T3_L1_3","x":56,"y":64},
          {"id":"A2T3_L1_4","x":70,"y":63},
          {"id":"A2T3_L1_5","x":89,"y":60}
      ]
  },

  auth2_t3_L_p4: {
      "image": "images/scenes/auth2_t3_L_p4.png",
      "title": "Authentic Starters 2 – Test 3 (Listening Part 4 – 6 Teddies)",
      "hotspots": [
          {"id":"A2T3_L4_EX","x":17,"y":66,"isExample":true,"exampleColor":"purple"},
          {"id":"A2T3_L4_1","x":17,"y":28},
          {"id":"A2T3_L4_2","x":84,"y":27},
          {"id":"A2T3_L4_3","x":43,"y":69},
          {"id":"A2T3_L4_4","x":79,"y":67},
          {"id":"A2T3_L4_5","x":62,"y":68}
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
          {"id":"A3T1_L1_EX","x":15,"y":63,"isExample":true,"exampleName":"Mark"},
          {"id":"A3T1_L1_1","x":32,"y":79},
          {"id":"A3T1_L1_2","x":41,"y":46},
          {"id":"A3T1_L1_3","x":57,"y":68},
          {"id":"A3T1_L1_4","x":70,"y":49},
          {"id":"A3T1_L1_5","x":88,"y":57}
      ]
  },

  auth3_t1_L_p4: {
      "image": "images/scenes/auth3_t1_L_p4.png",
      "title": "Authentic Starters 3 – Test 1 (Listening Part 4 – 6 Apples)",
      "hotspots": [
          {"id":"A3T1_L4_EX","x":40,"y":47,"isExample":true,"exampleColor":"pink"},
          {"id":"A3T1_L4_1","x":88,"y":38},
          {"id":"A3T1_L4_2","x":72,"y":68},
          {"id":"A3T1_L4_3","x":55,"y":65},
          {"id":"A3T1_L4_4","x":26,"y":39},
          {"id":"A3T1_L4_5","x":65,"y":35}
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
          {"id":"A3T2_L1_EX","x":14,"y":53,"isExample":true,"exampleName":"Anna"},
          {"id":"A3T2_L1_1","x":63,"y":61},
          {"id":"A3T2_L1_2","x":75,"y":59},
          {"id":"A3T2_L1_3","x":42,"y":59},
          {"id":"A3T2_L1_4","x":28,"y":64},
          {"id":"A3T2_L1_5","x":89,"y":69}
      ]
  },

  auth3_t2_L_p4: {
      "image": "images/scenes/auth3_t2_L_p4.png",
      "title": "Authentic Starters 3 – Test 2 (Listening Part 4 – 6 Fish)",
      "hotspots": [
          {"id":"A3T2_L4_EX","x":41,"y":44,"isExample":true,"exampleColor":"red"},
          {"id":"A3T2_L4_1","x":16,"y":68},
          {"id":"A3T2_L4_2","x":36,"y":82},
          {"id":"A3T2_L4_3","x":58,"y":68},
          {"id":"A3T2_L4_4","x":77,"y":82},
          {"id":"A3T2_L4_5","x":64,"y":33}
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
          {"id":"A3T3_L1_EX","x":12,"y":79,"isExample":true,"exampleName":"Anna"},
          {"id":"A3T3_L1_1","x":36,"y":61},
          {"id":"A3T3_L1_2","x":48,"y":59},
          {"id":"A3T3_L1_3","x":65,"y":56},
          {"id":"A3T3_L1_4","x":63,"y":81},
          {"id":"A3T3_L1_5","x":82,"y":58}
      ]
  },

  auth3_t3_L_p4: {
      "image": "images/scenes/auth3_t3_L_p4.png",
      "title": "Authentic Starters 3 – Test 3 (Listening Part 4 – 6 Cakes)",
      "hotspots": [
          {"id":"A3T3_L4_EX","x":80,"y":71,"isExample":true,"exampleColor":"purple"},
          {"id":"A3T3_L4_1","x":43,"y":38},
          {"id":"A3T3_L4_2","x":19,"y":47},
          {"id":"A3T3_L4_3","x":38,"y":65},
          {"id":"A3T3_L4_4","x":76,"y":33},
          {"id":"A3T3_L4_5","x":35,"y":88}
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
          {"id":"A4T1_L1_EX","x":29,"y":60,"isExample":true,"exampleName":"Mark"},
          {"id":"A4T1_L1_1","x":64,"y":57},
          {"id":"A4T1_L1_2","x":49,"y":49},
          {"id":"A4T1_L1_3","x":11,"y":61},
          {"id":"A4T1_L1_4","x":55,"y":81},
          {"id":"A4T1_L1_5","x":83,"y":58}
      ]
  },

  auth4_t1_L_p4: {
      "image": "images/scenes/auth4_t1_L_p4.png",
      "title": "Authentic Starters 4 – Test 1 (Listening Part 4)",
      "hotspots": [
          {"id":"A4T1_L4_EX","x":30,"y":21,"isExample":true,"exampleColor":"yellow"},
          {"id":"A4T1_L4_1","x":42,"y":76},
          {"id":"A4T1_L4_2","x":57,"y":48},
          {"id":"A4T1_L4_3","x":74,"y":42},
          {"id":"A4T1_L4_4","x":72,"y":68},
          {"id":"A4T1_L4_5","x":86,"y":65}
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
          {"id":"A4T2_L1_EX","x":59,"y":73,"isExample":true,"exampleName":"Sam"},
          {"id":"A4T2_L1_1","x":11,"y":66},
          {"id":"A4T2_L1_2","x":33,"y":33},
          {"id":"A4T2_L1_3","x":40,"y":61},
          {"id":"A4T2_L1_4","x":85,"y":47},
          {"id":"A4T2_L1_5","x":64,"y":53}
      ]
  },

  auth4_t2_L_p4: {
      "image": "images/scenes/auth4_t2_L_p4.png",
      "title": "Authentic Starters 4 – Test 2 (Listening Part 4)",
      "hotspots": [
          {"id":"A4T2_L4_EX","x":53,"y":25,"isExample":true,"exampleColor":"red"},
          {"id":"A4T2_L4_1","x":20,"y":65},
          {"id":"A4T2_L4_2","x":29,"y":80},
          {"id":"A4T2_L4_3","x":43,"y":59},
          {"id":"A4T2_L4_4","x":72,"y":46},
          {"id":"A4T2_L4_5","x":82,"y":50}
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
          {"id":"A4T3_L1_EX","x":62,"y":59,"isExample":true,"exampleName":"Grace"},
          {"id":"A4T3_L1_1","x":47,"y":82},
          {"id":"A4T3_L1_2","x":22,"y":70},
          {"id":"A4T3_L1_3","x":87,"y":55},
          {"id":"A4T3_L1_4","x":41,"y":50},
          {"id":"A4T3_L1_5","x":68,"y":41}
      ]
  },

  auth4_t3_L_p4: {
      "image": "images/scenes/auth4_t3_L_p4.png",
      "title": "Authentic Starters 4 – Test 3 (Listening Part 4)",
      "hotspots": [
          {"id":"A4T3_L4_EX","x":47,"y":74,"isExample":true,"exampleColor":"green"},
          {"id":"A4T3_L4_1","x":58,"y":44},
          {"id":"A4T3_L4_2","x":70,"y":59},
          {"id":"A4T3_L4_3","x":35,"y":65},
          {"id":"A4T3_L4_4","x":83,"y":69},
          {"id":"A4T3_L4_5","x":69,"y":86}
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
          {"id":"M01_L1_EX","x":15,"y":75,"isExample":true,"exampleName":"Eva"},
          {"id":"M01_L1_1","x":42,"y":39},
          {"id":"M01_L1_2","x":31,"y":54},
          {"id":"M01_L1_3","x":90,"y":61},
          {"id":"M01_L1_4","x":55,"y":57},
          {"id":"M01_L1_5","x":76,"y":56}
      ]
  },

  mock01_L_p4: {
      "image": "images/scenes/mock01_L_p4.png",
      "title": "Mock Test 01 – Collins Test 1 (Listening Part 4 – 6 Robots)",
      "hotspots": [
          {"id":"M01_L4_EX","x":33,"y":84,"isExample":true,"exampleColor":"orange"},
          {"id":"M01_L4_1","x":46,"y":84},
          {"id":"M01_L4_2","x":86,"y":83},
          {"id":"M01_L4_3","x":59,"y":86},
          {"id":"M01_L4_4","x":14,"y":46},
          {"id":"M01_L4_5","x":40,"y":68}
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
          {"id":"M02_L1_EX","x":35,"y":41,"isExample":true,"exampleName":"Kim"},
          {"id":"M02_L1_1","x":18,"y":54},
          {"id":"M02_L1_2","x":87,"y":41},
          {"id":"M02_L1_3","x":54,"y":47},
          {"id":"M02_L1_4","x":72,"y":54},
          {"id":"M02_L1_5","x":37,"y":66}
      ]
  },

  mock02_L_p4: {
      "image": "images/scenes/mock02_L_p4.png",
      "title": "Mock Test 02 – Collins Test 2 (Listening Part 4 – 6 Beach Balls)",
      "hotspots": [
          {"id":"M02_L4_EX","x":56,"y":50,"isExample":true,"exampleColor":"red"},
          {"id":"M02_L4_1","x":30,"y":51},
          {"id":"M02_L4_2","x":28,"y":85},
          {"id":"M02_L4_3","x":82,"y":63},
          {"id":"M02_L4_4","x":79,"y":79},
          {"id":"M02_L4_5","x":13,"y":42}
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
          {"id":"M03_L1_EX","x":14,"y":67,"isExample":true,"exampleName":"Ben"},
          {"id":"M03_L1_1","x":28,"y":60},
          {"id":"M03_L1_2","x":44,"y":64},
          {"id":"M03_L1_3","x":72,"y":77},
          {"id":"M03_L1_4","x":58,"y":54},
          {"id":"M03_L1_5","x":84,"y":49}
      ]
  },

  mock03_L_p4: {
      "image": "images/scenes/mock03_L_p4.png",
      "title": "Mock Test 03 – Collins Test 3 (Listening Part 4 – 6 Socks)",
      "hotspots": [
          {"id":"M03_L4_EX","x":29,"y":80,"isExample":true,"exampleColor":"blue"},
          {"id":"M03_L4_1","x":52,"y":84},
          {"id":"M03_L4_2","x":38,"y":66},
          {"id":"M03_L4_3","x":53,"y":53},
          {"id":"M03_L4_4","x":79,"y":58},
          {"id":"M03_L4_5","x":71,"y":69}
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
          {"id":"M04_L1_EX","x":16,"y":82,"isExample":true,"exampleName":"Alex"},
          {"id":"M04_L1_1","x":35,"y":41},
          {"id":"M04_L1_2","x":40,"y":67},
          {"id":"M04_L1_3","x":63,"y":57},
          {"id":"M04_L1_4","x":53,"y":81},
          {"id":"M04_L1_5","x":84,"y":67}
      ]
  },

  mock04_L_p4: {
      "image": "images/scenes/mock04_L_p4.png",
      "title": "Mock Test 04 – PLUS Test 1 (Listening Part 4 – 6 Frogs)",
      "hotspots": [
          {"id":"M04_L4_EX","x":13,"y":73,"isExample":true,"exampleColor":"yellow"},
          {"id":"M04_L4_1","x":25,"y":66},
          {"id":"M04_L4_2","x":51,"y":66},
          {"id":"M04_L4_3","x":50,"y":83},
          {"id":"M04_L4_4","x":77,"y":83},
          {"id":"M04_L4_5","x":88,"y":81}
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
          {"id":"M05_L1_EX","x":17,"y":56,"isExample":true,"exampleName":"Alice"},
          {"id":"M05_L1_1","x":44,"y":57},
          {"id":"M05_L1_2","x":76,"y":57},
          {"id":"M05_L1_3","x":27,"y":79},
          {"id":"M05_L1_4","x":60,"y":67},
          {"id":"M05_L1_5","x":88,"y":57}
      ]
  },

  mock05_L_p4: {
      "image": "images/scenes/mock05_L_p4.png",
      "title": "Mock Test 05 – PLUS Test 2 (Listening Part 4 – 6 Hats)",
      "hotspots": [
          {"id":"M05_L4_EX","x":16,"y":49,"isExample":true,"exampleColor":"purple"},
          {"id":"M05_L4_1","x":37,"y":20},
          {"id":"M05_L4_2","x":44,"y":74},
          {"id":"M05_L4_3","x":70,"y":29},
          {"id":"M05_L4_4","x":68,"y":66},
          {"id":"M05_L4_5","x":87,"y":55}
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
          {"id":"M06_L1_EX","x":88,"y":54,"isExample":true,"exampleName":"Bill"},
          {"id":"M06_L1_1","x":42,"y":52},
          {"id":"M06_L1_2","x":30,"y":79},
          {"id":"M06_L1_3","x":12,"y":61},
          {"id":"M06_L1_4","x":79,"y":63},
          {"id":"M06_L1_5","x":57,"y":51}
      ]
  },

  mock06_L_p4: {
      "image": "images/scenes/mock06_L_p4.png",
      "title": "Mock Test 06 – PLUS Test 3 (Listening Part 4 – 6 Fish)",
      "hotspots": [
          {"id":"M06_L4_EX","x":31,"y":86,"isExample":true,"exampleColor":"red"},
          {"id":"M06_L4_1","x":74,"y":83},
          {"id":"M06_L4_2","x":14,"y":55},
          {"id":"M06_L4_3","x":26,"y":66},
          {"id":"M06_L4_4","x":45,"y":79},
          {"id":"M06_L4_5","x":60,"y":56}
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
          {"id":"FIN_L1_EX","x":17,"y":56,"isExample":true,"exampleName":"Alice"},
          {"id":"FIN_L1_1","x":44,"y":57},
          {"id":"FIN_L1_2","x":76,"y":57},
          {"id":"FIN_L1_3","x":27,"y":79},
          {"id":"FIN_L1_4","x":60,"y":67},
          {"id":"FIN_L1_5","x":88,"y":57}
      ]
  },

  final_L_p4: {
      "image": "images/scenes/mock05_L_p4.png",
      "title": "Final Test – Practice Tests PLUS (Listening Part 4 – 6 Hats)",
      "hotspots": [
          {"id":"FIN_L4_EX","x":16,"y":49,"isExample":true,"exampleColor":"purple"},
          {"id":"FIN_L4_1","x":37,"y":20},
          {"id":"FIN_L4_2","x":44,"y":74},
          {"id":"FIN_L4_3","x":70,"y":29},
          {"id":"FIN_L4_4","x":68,"y":66},
          {"id":"FIN_L4_5","x":87,"y":55}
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
   * Listening Part 4: Ảnh 2D nét đen nền trắng + Bảng màu + Chấm tròn đồng nhất (chỉ hiện số 1..5 sau khi Nộp/Chấm điểm)
   */
  function mountPart4Scene(containerEl, sceneKey, idPrefix, savedColours, checkState, hideHints, onChange, options) {
    const revealNumbers = !!(options && options.revealNumbers);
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
            <span class="svg-guide">🎨 Chọn màu ở bảng bên dưới → bấm trực tiếp vào <b>chấm tròn trên tranh</b> để tô màu!</span>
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
              const st = revealNumbers && checkState ? checkState[h.qid] : null;
              const cls = st === "correct" ? "hs-ok" : st === "wrong" ? "hs-err" : "";
              const darkText = !curCol || ["white", "yellow", "pink", "orange"].includes(curCol);
              const pinText = h.isExample ? "★" : (revealNumbers ? h.numLabel : "");
              const pinAria = h.isExample ? "Câu ví dụ" : (revealNumbers ? `Tô màu điểm ${h.numLabel}` : "Chấm tô màu trên tranh");
              return `
                <button type="button" class="colour-pin colour-circle ${cls} ${h.isExample ? "hs-example" : ""}"
                  data-qid="${h.qid}" style="left:${h.x}%;top:${h.y}%;background:${fillHex};color:${darkText ? "#0f172a" : "#ffffff"};"
                  aria-label="${pinAria}">
                  <span>${pinText}</span>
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
