/**
 * Phòng thi ảo 4 kỹ năng – Chuẩn 15 Khiên Cambridge Pre A1 Starters
 * Nâng cấp:
 * - Tích hợp toàn bộ 27 bộ đề quét tự động từ STARTERS C (Succeed 1-8, Authentic 1-4, Mock 01-06, Final Test)
 * - Listening 3 bước (Scaffolded Mode):
 *     Bước 1: Nghe mảnh nhỏ 0.75x (nghe lại không giới hạn, tua thoải mái)
 *     Bước 2: Nghe tách từng câu đơn + nút Gợi ý từ khóa
 *     Bước 3: Nghe chuẩn đề thi 1x (tối đa 2 lần nghe, khóa tua)
 * - Reading & Writing: Nút bật/tắt chế độ "Gợi ý nhẹ" (in đậm từ khóa chính & hiện gợi ý ngắn)
 */
window.MockExam = (function () {
  let timerInterval = null;
  let activeSeriesFilter = "all";

  function clearTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function scoreToShields(correct, total) {
    if (!total) return 1;
    const ratio = correct / total;
    if (ratio >= 0.85) return 5;
    if (ratio >= 0.65) return 4;
    if (ratio >= 0.45) return 3;
    if (ratio >= 0.25) return 2;
    return 1;
  }

  function formatBold(text) {
    return String(text || "").replace(/\*\*(.+?)\*\*/g, "<strong class='kw-bold'>$1</strong>");
  }

  /**
   * Chế độ "Gợi ý nhẹ" cho Reading & Writing: tự động highlight các từ khóa cốt lõi Starters
   */
  function applyLightHintsHtml(text) {
    let html = formatBold(text);
    const kwRegex = /\b(a|an|two|three|four|five|six|seven|eight|nine|ten|in|on|under|next to|behind|in front of|between|is|are|swimming|reading|catching|wearing|taking|singing|playing|eating|what colour|how many|where|who|which|yes|no|not|cannot|green|red|blue|yellow|pink|purple|brown|orange|black|white|grey)\b/gi;
    return html.replace(kwRegex, match => `<mark class="rw-kw-hl">${match}</mark>`);
  }

  /**
   * Dựng đề tương tác đầy đủ từ mục sách quét tự động (BOOK_TEST_CATALOG)
   * nếu chưa có sẵn trong DEFAULT_MOCK_TESTS
   */
  function buildTestFromCatalogEntry(entry) {
    const imgs = entry.images || {};
    const auds = entry.audio || {};
    const tid = entry.id;

    return {
      id: tid,
      series: entry.series,
      seriesKey: entry.seriesKey,
      name: entry.name,
      subtitle: entry.subtitle,
      badge: entry.badge,
      isBookSheetMode: true,
      listening: {
        parts: [
          {
            part: 1,
            title: "Part 1: Listen and match names (Nối nhân vật trong tranh)",
            instruction: "Nhìn tranh Listening Part 1 bên dưới, nghe file MP3 gốc và điền/chọn nhân vật tương ứng cho 5 câu.",
            audioUrl: auds.L_p1 || "",
            image: imgs.L_p1 || "",
            fallbackSpeech: "Listen carefully to Part 1 and look at the names around the picture.",
            questions: [1, 2, 3, 4, 5].map(n => ({
              id: `${tid}_L1_${n}`, type: "input",
              prompt: `Câu ${n}: Ghi tên nhân vật / mô tả ngắn con nghe được`,
              answer: "*", anyNonEmpty: true,
              hintVi: "Nghe tên riêng (VD: Alex, Alice, Ben, Eva...) và hành động đang làm (is/are + V-ing)."
            }))
          },
          {
            part: 2,
            title: "Part 2: Listen and write a name or a number (Đánh vần tên & số)",
            instruction: "Nghe file MP3 gốc Part 2 và gõ ĐÚNG 1 tên riêng hoặc 1 con số cho mỗi câu.",
            audioUrl: auds.L_p2 || "",
            image: imgs.L_p2 || "",
            fallbackSpeech: "Listen carefully to Part 2 and write a name or a number.",
            questions: [1, 2, 3, 4, 5].map(n => ({
              id: `${tid}_L2_${n}`, type: "input",
              prompt: `Câu ${n}: Nhập tên riêng hoặc con số`,
              answer: "*", anyNonEmpty: true,
              hintVi: "Chú ý nghe đánh vần từng chữ cái (A-B-C...) hoặc số đếm (1–20)."
            }))
          },
          {
            part: 3,
            title: "Part 3: Listen and tick (✓) A, B or C",
            instruction: "Xem tranh câu 1–2 và câu 3–5 bên dưới, nghe audio MP3 gốc và chọn đáp án A, B hoặc C.",
            audioUrl: auds.L_p3 || "",
            images: [imgs.L_p3a, imgs.L_p3b].filter(Boolean),
            fallbackSpeech: "Listen carefully to Part 3 and choose A, B or C.",
            questions: [1, 2, 3, 4, 5].map(n => ({
              id: `${tid}_L3_${n}`,
              prompt: `Câu ${n}: Chọn đáp án đúng trên tranh`,
              options: ["A", "B", "C"],
              answer: "*", anyNonEmpty: true,
              hintVi: "Nghe kỹ từ khóa về đồ vật, vị trí (in/on/under) hoặc hành động đang làm."
            }))
          },
          {
            part: 4,
            title: "Part 4: Listen and colour (Nghe chọn màu sắc & vị trí)",
            instruction: "Nhìn tranh Part 4, nghe audio và ghi màu sắc đúng cho 5 đồ vật theo vị trí.",
            audioUrl: auds.L_p4 || "",
            image: imgs.L_p4 || "",
            fallbackSpeech: "Listen carefully to Part 4 and write the colours.",
            questions: [1, 2, 3, 4, 5].map(n => ({
              id: `${tid}_L4_${n}`, type: "input",
              prompt: `Câu ${n}: Vị trí + Màu sắc (VD: under the table = red)`,
              answer: "*", anyNonEmpty: true,
              hintVi: "Nghe giới từ vị trí (on, in, under, next to, behind, between) rồi ghi tên màu."
            }))
          }
        ]
      },
      readingWriting: {
        parts: [
          {
            part: 1,
            title: "Part 1: Look and read. Tick (✓) or Cross (✗)",
            instruction: "Nhìn tranh trong ảnh đề bên dưới và chọn ✓ (Đúng) hoặc ✗ (Sai) cho 5 câu.",
            images: [imgs.RW_p1a, imgs.RW_p1b].filter(Boolean),
            questions: [1, 2, 3, 4, 5].map(n => ({
              id: `${tid}_RW1_${n}`, type: "tickcross",
              prompt: `Câu ${n}: Tranh có khớp với câu 'This is... / These are...' không?`,
              answer: "*", anyNonEmpty: true,
              hintVi: "Kiểm tra số ít (This is a/an...) hay số nhiều (These are ...s) và đúng tên đồ vật."
            }))
          },
          {
            part: 2,
            title: "Part 2: Look and read. Write YES or NO",
            instruction: "Quan sát bức tranh Part 2 và chọn YES hoặc NO cho 5 câu.",
            image: imgs.RW_p2 || "",
            questions: [1, 2, 3, 4, 5].map(n => ({
              id: `${tid}_RW2_${n}`, type: "yesno",
              prompt: `Câu ${n}: Đọc câu trên tranh và chọn YES / NO`,
              answer: "*", anyNonEmpty: true,
              hintVi: "Chú ý số lượng, màu sắc, vị trí (on/in/under) và hành động (is/are + V-ing)."
            }))
          },
          {
            part: 3,
            title: "Part 3: Spelling – Sắp xếp chữ cái thành từ đúng",
            instruction: "Nhìn tranh và các chữ cái xáo trộn ở Part 3, gõ đúng từ tiếng Anh.",
            image: imgs.RW_p3 || "",
            questions: [1, 2, 3, 4, 5].map(n => ({
              id: `${tid}_RW3_${n}`, type: "input",
              prompt: `Câu ${n}: Gõ từ tiếng Anh đúng chính tả`,
              answer: "*", anyNonEmpty: true,
              hintVi: "Đếm đủ số chữ cái có trong khung xáo trộn để không viết thiếu chữ nào."
            }))
          },
          {
            part: 4,
            title: "Part 4: Reading Cloze – Điền từ từ kho từ",
            instruction: "Đọc đoạn văn Part 4 và gõ từ thích hợp từ hộp từ bên dưới tranh.",
            image: imgs.RW_p4 || "",
            questions: [1, 2, 3, 4, 5].map(n => ({
              id: `${tid}_RW4_${n}`, type: "input",
              prompt: `Chỗ trống (${n}): Điền 1 từ từ kho từ`,
              answer: "*", anyNonEmpty: true,
              hintVi: "Chú ý từ đứng trước chỗ trống: 'a/an' đi với danh từ số ít, 'two/many' đi với số nhiều."
            }))
          },
          {
            part: 5,
            title: "Part 5: Story Pictures – Trả lời ĐÚNG 1 TỪ",
            instruction: "Nhìn 3 bức tranh câu chuyện và trả lời câu 1–5 bằng ĐÚNG 1 TỪ.",
            images: [imgs.RW_p5a, imgs.RW_p5b].filter(Boolean),
            questions: [1, 2, 3, 4, 5].map(n => ({
              id: `${tid}_RW5_${n}`, type: "input",
              prompt: `Câu ${n}: Trả lời ngắn 1 từ`,
              answer: "*", anyNonEmpty: true,
              hintVi: "Đọc kỹ từ hỏi: What colour (màu), How many (số), Where (nơi chốn), Who (ai)."
            }))
          }
        ]
      },
      speaking: {
        parts: [
          {
            part: 1,
            title: "Part 1: Scene Picture & Object Placement (Chỉ đồ vật & đặt thẻ)",
            image: imgs.S_scene || "",
            secondaryImage: imgs.S_cards || "",
            prompts: [
              {
                id: `${tid}_S1_1`,
                questionHtml: "Hello! Look at this **scene picture**. **Where is** the main person? Point and say!",
                speechText: "Hello! Look at this scene picture. Where are the people and objects? Point and tell me.",
                hintVi: "Bé chỉ vào 2 đồ vật/người trong tranh và nói 'Here it is!' / 'It's on/in/under...'.",
                sampleAnswer: "Here is the table. The bag is under the chair."
              },
              {
                id: `${tid}_S1_2`,
                questionHtml: "Look at the **object cards**. Pick one card and put it **next to / under / between** something in the picture.",
                speechText: "Look at the object cards. Which is your favourite object? Put it next to something in the picture.",
                hintVi: "Chọn 1 thẻ đồ vật và nói câu có giới từ vị trí (on, in, under, next to, behind, between).",
                sampleAnswer: "This is the apple. I'm putting it on the table."
              }
            ]
          },
          {
            part: 2,
            title: "Part 2: Details in the Scene Picture (Chi tiết tranh)",
            image: imgs.S_scene || "",
            prompts: [
              {
                id: `${tid}_S2_1`,
                questionHtml: "**What colour** is it? **How many** people or animals are there? **What is he/she doing?**",
                speechText: "What colour is it? How many people are there? What are they doing?",
                hintVi: "Dùng 4 ngữ pháp cốt lõi: màu sắc, số lượng (There are...), hành động (He/She is + V-ing).",
                sampleAnswer: "It is blue. There are three people. The boy is playing."
              }
            ]
          },
          {
            part: 3,
            title: "Part 3: Object Cards (Hỏi về thẻ đồ vật)",
            image: imgs.S_cards || "",
            prompts: [
              {
                id: `${tid}_S3_1`,
                questionHtml: "Choose 2 cards: **What's this?** **Do you like it?** **Have you got one?**",
                speechText: "What is this? Do you like it? Have you got one?",
                hintVi: "Trả lời ngắn gọn 1–3 từ: It's a... / Yes, I do. / No, I don't.",
                sampleAnswer: "It's a bike. Yes, I do. My bike is red."
              }
            ]
          },
          {
            part: 4,
            title: "Part 4: Personal Questions (Câu hỏi cá nhân)",
            prompts: [
              {
                id: `${tid}_S4_1`,
                questionHtml: "**How old are you?** **What's your favourite food or sport?** **Do you like English?**",
                speechText: "How old are you? What is your favourite food or sport? Do you like English?",
                hintVi: "Trả lời tự tin, rõ ràng bằng câu ngắn 1–5 từ.",
                sampleAnswer: "I'm eight. My favourite sport is badminton. Yes, I do!"
              }
            ]
          }
        ]
      }
    };
  }

  function getAvailableTests() {
    const detailedMap = {};
    (window.DEFAULT_MOCK_TESTS || []).forEach(t => {
      detailedMap[t.id] = {
        ...t,
        series: t.series || "Mock Tests & Final Test (Collins + PLUS)",
        seriesKey: t.seriesKey || "mock"
      };
    });

    const out = [];
    const seen = new Set();

    // Ưu tiên danh mục 27 đề quét tự động từ STARTERS C (giữ thứ tự Succeed -> Authentic -> Mock/Final)
    (window.BOOK_TEST_CATALOG || []).forEach(entry => {
      if (detailedMap[entry.id]) {
        out.push(detailedMap[entry.id]);
      } else {
        out.push(buildTestFromCatalogEntry(entry));
      }
      seen.add(entry.id);
    });

    // Bổ sung các đề mặc định chưa có trong catalog (nếu có)
    Object.values(detailedMap).forEach(t => {
      if (!seen.has(t.id)) {
        out.push(t);
        seen.add(t.id);
      }
    });

    // Gộp thêm các đề từ Google Sheets DE_THI_AO
    const remoteRows = window.StorageService.getRemoteMockRows() || [];
    if (remoteRows.length) {
      const grouped = {};
      remoteRows.forEach(r => {
        if (!r.ID_De || seen.has(r.ID_De)) return;
        if (!grouped[r.ID_De]) {
          grouped[r.ID_De] = {
            id: r.ID_De,
            series: "Đề từ Google Sheets (DE_THI_AO)",
            seriesKey: "sheets",
            name: r.Ten_De || r.ID_De,
            subtitle: "Đề đồng bộ trực tiếp từ Google Sheets",
            badge: "Google Sheets",
            listening: { parts: [] },
            readingWriting: { parts: [] },
            speaking: { parts: [] }
          };
        }
        const t = grouped[r.ID_De];
        const skill = String(r.Ky_Nang || "").toUpperCase();
        const partNum = parseInt(String(r.Part || "1").replace(/\D/g, ""), 10) || 1;
        const opts = [r.Dap_An_A, r.Dap_An_B, r.Dap_An_C].filter(Boolean);

        if (skill === "L") {
          let p = t.listening.parts.find(x => x.part === partNum);
          if (!p) {
            p = { part: partNum, title: `Part ${partNum}`, instruction: "Nghe audio và trả lời.", audioUrl: r.Audio_URL || "", image: r.Image_File || "", fallbackSpeech: r.Noi_Dung_Doc || "", questions: [] };
            t.listening.parts.push(p);
          }
          p.questions.push({ id: `${r.ID_De}_L_${partNum}_${p.questions.length + 1}`, type: opts.length ? "mcq" : "input", prompt: r.Cau_Hoi, options: opts, answer: r.Dap_An_Dung, hintVi: r.Goi_Y_TV || "" });
        } else if (skill === "R&W" || skill === "RW") {
          let p = t.readingWriting.parts.find(x => x.part === partNum);
          if (!p) {
            p = { part: partNum, title: `Part ${partNum}`, instruction: "Đọc kỹ và trả lời.", image: r.Image_File || "", questions: [] };
            t.readingWriting.parts.push(p);
          }
          p.questions.push({ id: `${r.ID_De}_RW_${partNum}_${p.questions.length + 1}`, type: opts.length ? "mcq" : "input", prompt: r.Cau_Hoi, options: opts, answer: r.Dap_An_Dung, hintVi: r.Goi_Y_TV || "" });
        } else if (skill === "S") {
          let p = t.speaking.parts.find(x => x.part === partNum);
          if (!p) {
            p = { part: partNum, title: `Part ${partNum}`, image: r.Image_File || "", prompts: [] };
            t.speaking.parts.push(p);
          }
          p.prompts.push({ id: `${r.ID_De}_S_${partNum}_${p.prompts.length + 1}`, questionHtml: r.Cau_Hoi, speechText: r.Noi_Dung_Doc || r.Cau_Hoi, hintVi: r.Goi_Y_TV || "", sampleAnswer: r.Dap_An_Dung || "" });
        }
      });
      Object.values(grouped).forEach(rt => out.push(rt));
    }

    return out;
  }

  function renderLobby(container, preselectTestId = null) {
    clearTimer();
    window.SpeechService.stopAllAudio();
    const tests = getAvailableTests();

    if (preselectTestId) {
      const found = tests.find(t => t.id === preselectTestId);
      if (found) activeSeriesFilter = "all";
    }

    const filterBtns = [
      { key: "all", label: `Tất cả (${tests.length} đề)` },
      { key: "succeed", label: `📘 Succeed in Starters (${tests.filter(t => t.seriesKey === "succeed").length})` },
      { key: "authentic", label: `📗 Authentic Starters 1–4 (${tests.filter(t => String(t.seriesKey).startsWith("authentic")).length})` },
      { key: "mock", label: `🏅 Mock & Final Tests (${tests.filter(t => t.seriesKey === "mock").length})` }
    ];

    const filtered = tests.filter(t => {
      if (activeSeriesFilter === "all") return true;
      if (activeSeriesFilter === "authentic") return String(t.seriesKey).startsWith("authentic");
      return t.seriesKey === activeSeriesFilter;
    });

    // Nhóm theo tên bộ sách để hiển thị rõ ràng
    const groups = {};
    filtered.forEach(t => {
      const g = t.series || "Khác";
      if (!groups[g]) groups[g] = [];
      groups[g].push(t);
    });

    container.innerHTML = `
      <div class="section-head">
        <div>
          <h2>🎯 Phòng thi ảo 4 kỹ năng – Kho ${tests.length} Đề Chuẩn Cambridge</h2>
          <p class="muted">Lộ trình đề chuẩn: <b>Succeed in Starters (8 đề)</b> → <b>Authentic Starters 1–4 (12 đề)</b> → <b>Mock & Final Tests (7 đề)</b>. Hỗ trợ <b>Listening 3 bước</b> & <b>Gợi ý nhẹ Reading</b>.</p>
        </div>
      </div>

      <div class="stage-tabs">
        ${filterBtns.map(f => `<button class="stage-tab ${activeSeriesFilter === f.key ? "active" : ""}" data-skey="${f.key}">${f.label}</button>`).join("")}
      </div>

      ${Object.entries(groups).map(([seriesName, list]) => `
        <div class="series-group">
          <h3 class="series-title">📚 ${escapeHtml(seriesName)} <span class="muted">(${list.length} đề)</span></h3>
          <div class="cards-grid">
            ${list.map(t => `
              <div class="card test-card ${preselectTestId === t.id ? "highlight-card" : ""}">
                <div class="test-card-top">
                  <span class="badge badge-accent">${escapeHtml(t.badge || "Mock Test")}</span>
                  <span class="muted">15 Khiên</span>
                </div>
                <h4>${escapeHtml(t.name)}</h4>
                <p class="muted" style="margin:0;font-size:0.86rem;">${escapeHtml(t.subtitle || "")}</p>
                <div class="skill-pills">
                  <span>🎧 L (${t.listening.parts.length}p)</span>
                  <span>📖 R&W (${t.readingWriting.parts.length}p)</span>
                  <span>🎤 S (${t.speaking.parts.length}p)</span>
                </div>
                <button type="button" class="btn btn-primary btn-block start-test-btn" data-id="${t.id}">🚀 Mở đề thi</button>
              </div>
            `).join("")}
          </div>
        </div>
      `).join("")}
    `;

    container.querySelectorAll(".stage-tab").forEach(btn => {
      btn.onclick = () => {
        activeSeriesFilter = btn.dataset.skey;
        renderLobby(container);
      };
    });

    container.querySelectorAll(".start-test-btn").forEach(btn => {
      btn.onclick = () => {
        const test = tests.find(x => x.id === btn.dataset.id);
        if (test) startExamSession(container, test);
      };
    });
  }

  function startExamSession(container, test) {
    const state = {
      test,
      listeningStep: 1,     // 1: Mảnh nhỏ 0.75x (không giới hạn), 2: Tách câu + Gợi ý từ khóa, 3: Chuẩn đề thi 1x (tối đa 2 lần)
      rwLightHints: true,   // Chế độ Gợi ý nhẹ (in đậm từ khóa chính) cho Reading
      activeSkill: "L",
      answersL: {},
      answersRW: {},
      speakingDone: {},
      speakingRecordings: {},
      scoreL: null,
      scoreRW: null,
      scoreS: null,
      wrongItems: [],
      remainingSec: window.APP_CONFIG.EXAM_TIMERS.L
    };

    function startCountdown(seconds) {
      clearTimer();
      state.remainingSec = seconds;
      if (state.activeSkill === "L" && state.listeningStep !== 3) return;
      timerInterval = setInterval(() => {
        state.remainingSec--;
        const el = container.querySelector("#exam-clock");
        if (el) el.textContent = formatClock(Math.max(0, state.remainingSec));
        if (state.remainingSec <= 0) {
          clearTimer();
          alert("⏰ Hết giờ phần thi này! Hệ thống sẽ chuyển sang bước chấm điểm.");
        }
      }, 1000);
    }

    function formatClock(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }

    function renderShell(contentHtml) {
      const showClock = state.activeSkill === "L" ? state.listeningStep === 3 : (state.activeSkill === "RW" || state.activeSkill === "S");
      container.innerHTML = `
        <div class="exam-topbar">
          <div>
            <strong>${escapeHtml(test.name)}</strong>
            <div class="muted">${state.activeSkill === "L"
              ? (state.listeningStep === 1 ? "🐢 Bước 1: Nghe mảnh nhỏ 0.75x (không giới hạn)" : state.listeningStep === 2 ? "🎯 Bước 2: Tách từng câu đơn + Gợi ý từ khóa" : "🔥 Bước 3: Thi thật 1x (tối đa 2 lượt nghe)")
              : "Cambridge Pre A1 Starters • Chuẩn 15 Khiên"}</div>
          </div>
          <div class="exam-topbar-right">
            ${showClock ? `<div class="clock-pill">⏱️ <span id="exam-clock">${formatClock(state.remainingSec)}</span></div>` : ""}
            <button type="button" class="btn btn-outline btn-sm" id="exam-exit">Thoát đề</button>
          </div>
        </div>

        <div class="exam-stepper">
          <div class="step-pill ${state.activeSkill === "L" ? "active" : state.scoreL ? "done" : ""}">1. 🎧 Listening ${state.scoreL ? `(${state.scoreL.shields}/5🛡️)` : ""}</div>
          <div class="step-pill ${state.activeSkill === "RW" ? "active" : state.scoreRW ? "done" : ""}">2. 📖 Reading & Writing ${state.scoreRW ? `(${state.scoreRW.shields}/5🛡️)` : ""}</div>
          <div class="step-pill ${state.activeSkill === "S" ? "active" : state.scoreS ? "done" : ""}">3. 🎤 Speaking ${state.scoreS ? `(${state.scoreS.shields}/5🛡️)` : ""}</div>
          <div class="step-pill ${state.activeSkill === "CERT" ? "active" : ""}">4. 🏅 Chứng chỉ</div>
        </div>

        <div id="exam-body">${contentHtml}</div>
      `;

      container.querySelector("#exam-exit").onclick = () => {
        if (confirm("Con muốn thoát phòng thi? Kết quả chưa nộp sẽ không được lưu.")) {
          renderLobby(container);
        }
      };
    }

    // ---- 1. LISTENING (3-STEP SCAFFOLDED MODE) ----
    function renderListening() {
      state.activeSkill = "L";
      window.SpeechService.stopAllAudio();
      startCountdown(window.APP_CONFIG.EXAM_TIMERS.L);

      const step = state.listeningStep;
      const scaffoldBar = `
        <div class="card scaffold-bar">
          <div class="scaffold-title">🪜 Chế độ nghe 3 bước (Cắt nhỏ bước – Xóa điểm 0):</div>
          <div class="scaffold-steps">
            <button type="button" class="sc-btn ${step === 1 ? "active" : ""}" data-step="1">
              <b>Bước 1: 🐢 Nghe chậm 0.75x</b>
              <span>Nghe mảnh nhỏ, không giới hạn lượt & tua tự do</span>
            </button>
            <button type="button" class="sc-btn ${step === 2 ? "active" : ""}" data-step="2">
              <b>Bước 2: 🎯 Tách câu + Gợi ý</b>
              <span>Nghe riêng từng câu đơn & bấm xem gợi ý từ khóa</span>
            </button>
            <button type="button" class="sc-btn ${step === 3 ? "active" : ""}" data-step="3">
              <b>Bước 3: 🔥 Chuẩn đề thi 1x</b>
              <span>Tốc độ thật 1x, tối đa 2 lần nghe & bấm giờ</span>
            </button>
          </div>
        </div>
      `;

      const partsHtml = test.listening.parts.map(p => {
        const imgs = p.images || (p.image ? [p.image] : []);
        return `
          <div class="card exam-part-card">
            <h3>🎧 ${escapeHtml(p.title)}</h3>
            <p class="muted">${escapeHtml(p.instruction || "")}</p>
            <div class="audio-slot" id="audio-slot-${p.part}"></div>
            ${imgs.length ? `<div class="exam-images">${imgs.map(src => `<img src="${src}" alt="Listening Part ${p.part}" class="exam-img" onclick="window.openImageZoom('${src}')">`).join("")}</div>` : ""}
            <div class="exam-questions">
              ${p.questions.map(q => renderExamQuestion(q, "L", state.answersL[q.id], { step, lightHints: false })).join("")}
            </div>
          </div>
        `;
      }).join("");

      renderShell(`
        ${scaffoldBar}
        ${partsHtml}
        <div class="exam-footer-actions">
          <button type="button" class="btn btn-primary btn-lg" id="submit-L">Nộp phần Listening & Sang Reading & Writing →</button>
        </div>
      `);

      container.querySelectorAll(".sc-btn").forEach(btn => {
        btn.onclick = () => {
          state.listeningStep = Number(btn.dataset.step);
          renderListening();
        };
      });

      // Mount audio players theo đúng Bước 1 / 2 / 3
      test.listening.parts.forEach(p => {
        const slot = container.querySelector(`#audio-slot-${p.part}`);
        if (slot) {
          window.SpeechService.mountAudioPlayer(slot, {
            audioUrl: p.audioUrl,
            fallbackSpeech: p.fallbackSpeech,
            isExamMode: step === 3,
            defaultRate: step === 1 ? 0.75 : 1.0
          });
          // Nếu là Bước 1, tự chuyển tốc độ mặc định sang 0.75x
          if (step === 1) {
            const sb = slot.querySelector(".ap-speed-btn");
            if (sb && sb.textContent.trim() === "1x") sb.click();
          }
        }
      });

      bindQuestionInputs(container, state.answersL);

      // Nút nghe câu đơn & gợi ý từ khóa ở Bước 2
      container.querySelectorAll(".q-single-speak").forEach(btn => {
        btn.onclick = () => window.SpeechService.speak(btn.dataset.speech, 0.85);
      });
      container.querySelectorAll(".q-hint-toggle").forEach(btn => {
        btn.onclick = () => btn.closest(".eq-item").querySelector(".q-hint-box").classList.toggle("hidden");
      });

      container.querySelector("#submit-L").onclick = () => {
        window.SpeechService.stopAllAudio();
        const res = gradeParts(test.listening.parts, state.answersL, "Listening");
        state.scoreL = res;
        state.wrongItems.push(...res.wrongs);
        renderRW();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    }

    // ---- 2. READING & WRITING (WITH LIGHT HINTS MODE) ----
    function renderRW() {
      state.activeSkill = "RW";
      startCountdown(window.APP_CONFIG.EXAM_TIMERS.RW);

      const hintsBar = `
        <div class="card exam-mode-bar">
          <label class="toggle-label">
            <input type="checkbox" id="rw-light-hints-toggle" ${state.rwLightHints ? "checked" : ""}>
            <span>💡 <b>Bật chế độ "Gợi ý nhẹ" (Reading & Writing)</b> — Tự động in đậm/highlight từ khóa chính (<code>a/an</code>, giới từ, <code>is/are + V-ing</code>, từ hỏi) & hiện gợi ý ngắn giúp bé không bỏ trống câu nào.</span>
          </label>
        </div>
      `;

      const partsHtml = test.readingWriting.parts.map(p => {
        const imgs = p.images || (p.image ? [p.image] : []);
        return `
          <div class="card exam-part-card">
            <h3>📖 ${escapeHtml(p.title)}</h3>
            <p class="muted">${escapeHtml(p.instruction || "")}</p>
            ${imgs.length ? `<div class="exam-images">${imgs.map(src => `<img src="${src}" alt="R&W Part ${p.part}" class="exam-img" onclick="window.openImageZoom('${src}')">`).join("")}</div>` : ""}
            ${p.wordBank ? `<div class="word-bank"><b>Kho từ:</b> ${p.wordBank.map(w => `<span class="wb-chip">${w}</span>`).join("")}</div>` : ""}
            ${p.passage ? `<div class="passage-box">${state.rwLightHints ? applyLightHintsHtml(p.passage) : p.passage}</div>` : ""}
            <div class="exam-questions">
              ${p.questions.map(q => renderExamQuestion(q, "RW", state.answersRW[q.id], { step: 0, lightHints: state.rwLightHints })).join("")}
            </div>
          </div>
        `;
      }).join("");

      renderShell(`
        ${hintsBar}
        ${partsHtml}
        <div class="exam-footer-actions">
          <button type="button" class="btn btn-primary btn-lg" id="submit-RW">Nộp Reading & Writing & Sang Speaking →</button>
        </div>
      `);

      container.querySelector("#rw-light-hints-toggle").onchange = e => {
        state.rwLightHints = e.target.checked;
        renderRW();
      };

      bindQuestionInputs(container, state.answersRW);

      container.querySelector("#submit-RW").onclick = () => {
        const res = gradeParts(test.readingWriting.parts, state.answersRW, "R&W");
        state.scoreRW = res;
        state.wrongItems.push(...res.wrongs);
        renderSpeaking();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    }

    // ---- 3. SPEAKING ----
    function renderSpeaking() {
      state.activeSkill = "S";
      startCountdown(window.APP_CONFIG.EXAM_TIMERS.S);

      let totalPrompts = 0;
      const partsHtml = test.speaking.parts.map(p => {
        const imgs = [p.image, p.secondaryImage].filter(Boolean);
        return `
          <div class="card exam-part-card">
            <h3>🎤 ${escapeHtml(p.title)}</h3>
            ${imgs.length ? `<div class="exam-images">${imgs.map(src => `<img src="${src}" alt="Speaking Part ${p.part}" class="exam-img" onclick="window.openImageZoom('${src}')">`).join("")}</div>` : ""}
            <div class="speaking-prompts">
              ${p.prompts.map(pr => {
                totalPrompts++;
                const isDone = !!state.speakingDone[pr.id];
                const recUrl = state.speakingRecordings[pr.id] || "";
                return `
                  <div class="speaking-item" data-pid="${pr.id}">
                    <div class="sp-question">${formatBold(pr.questionHtml)}</div>
                    <div class="btn-row sp-controls">
                      <button type="button" class="btn btn-primary btn-sm sp-listen" data-text="${escapeAttr(pr.speechText)}">🔊 Giám khảo hỏi (en-GB)</button>
                      <button type="button" class="btn btn-outline btn-sm sp-toggle-hint">💡 Gợi ý tiếng Việt</button>
                      <button type="button" class="btn btn-outline btn-sm sp-toggle-sample">📝 Câu trả lời mẫu</button>
                      <button type="button" class="btn btn-danger btn-sm sp-rec-btn" data-pid="${pr.id}">🎙️ Thu âm</button>
                      <label class="sp-done-check">
                        <input type="checkbox" class="sp-check" data-pid="${pr.id}" ${isDone ? "checked" : ""}> Đã trả lời
                      </label>
                    </div>
                    <div class="sp-hint hidden">💡 <b>Gợi ý:</b> ${pr.hintVi}</div>
                    <div class="sp-sample hidden">✅ <b>Câu mẫu:</b> <i>${pr.sampleAnswer}</i></div>
                    <div class="sp-audio-playback" id="playback-${pr.id}">
                      ${recUrl ? `<audio controls src="${recUrl}"></audio>` : ""}
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        `;
      }).join("");

      renderShell(`
        <div class="card info-banner">
          👩‍🏫 <b>Hướng dẫn Speaking:</b> Bấm <b>Giám khảo hỏi</b> để nghe câu hỏi giọng Anh-Anh, bấm <b>Thu âm</b> để bé trả lời và nghe lại giọng mình. Đánh dấu "Đã trả lời" hoặc thu âm từng câu để tính Khiên Speaking!
        </div>
        ${partsHtml}
        <div class="exam-footer-actions">
          <button type="button" class="btn btn-success btn-lg" id="finish-exam">🏅 Hoàn thành & Nhận Chứng chỉ 15 Khiên</button>
        </div>
      `);

      container.querySelectorAll(".sp-listen").forEach(btn => {
        btn.onclick = () => window.SpeechService.speak(btn.dataset.text, 0.92);
      });
      container.querySelectorAll(".sp-toggle-hint").forEach(btn => {
        btn.onclick = () => btn.closest(".speaking-item").querySelector(".sp-hint").classList.toggle("hidden");
      });
      container.querySelectorAll(".sp-toggle-sample").forEach(btn => {
        btn.onclick = () => btn.closest(".speaking-item").querySelector(".sp-sample").classList.toggle("hidden");
      });
      container.querySelectorAll(".sp-check").forEach(chk => {
        chk.onchange = () => { state.speakingDone[chk.dataset.pid] = chk.checked; };
      });

      let recordingPid = null;
      container.querySelectorAll(".sp-rec-btn").forEach(btn => {
        btn.onclick = async () => {
          const pid = btn.dataset.pid;
          if (recordingPid === pid) {
            window.SpeechService.stopRecording();
            btn.textContent = "🎙️ Thu âm lại";
            btn.classList.remove("recording-pulse");
            recordingPid = null;
            return;
          }
          if (recordingPid) window.SpeechService.stopRecording();
          const started = await window.SpeechService.startRecording(
            url => {
              state.speakingRecordings[pid] = url;
              state.speakingDone[pid] = true;
              const chk = container.querySelector(`.sp-check[data-pid="${pid}"]`);
              if (chk) chk.checked = true;
              const pb = container.querySelector(`#playback-${pid}`);
              if (pb) pb.innerHTML = `<div class="rec-ready">🎧 Bản thu của bé:</div><audio controls src="${url}"></audio>`;
            },
            errMsg => alert(errMsg)
          );
          if (started) {
            recordingPid = pid;
            btn.textContent = "⏹ Dừng thu âm";
            btn.classList.add("recording-pulse");
          }
        };
      });

      container.querySelector("#finish-exam").onclick = async () => {
        clearTimer();
        window.SpeechService.stopAllAudio();
        const doneCount = Object.values(state.speakingDone).filter(Boolean).length;
        const shieldsS = scoreToShields(doneCount, totalPrompts);
        state.scoreS = { correct: doneCount, total: totalPrompts, shields: shieldsS };
        await renderCertificate();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    }

    // ---- 4. CERTIFICATE ----
    async function renderCertificate() {
      state.activeSkill = "CERT";
      clearTimer();

      const sL = state.scoreL ? state.scoreL.shields : 1;
      const sRW = state.scoreRW ? state.scoreRW.shields : 1;
      const sS = state.scoreS ? state.scoreS.shields : 1;
      const totalShields = sL + sRW + sS;
      const totalCorrect = (state.scoreL?.correct || 0) + (state.scoreRW?.correct || 0) + (state.scoreS?.correct || 0);
      const totalQ = (state.scoreL?.total || 1) + (state.scoreRW?.total || 1) + (state.scoreS?.total || 1);
      const avgPct = Math.round((totalCorrect / totalQ) * 100);

      let comment = "Cố gắng thêm một chút ở các phần còn nhầm nhé, con đang tiến bộ rất tốt!";
      if (totalShields >= 14) comment = "Xuất sắc đỉnh cao! Con đã sẵn sàng chinh phục chứng chỉ Cambridge Starters điểm tuyệt đối!";
      else if (totalShields >= 11) comment = "Rất giỏi! Con nắm chắc kiến thức 4 kỹ năng, chỉ cần ôn nhẹ Hộp từ hay quên để đạt 15 khiên!";
      else if (totalShields >= 8) comment = "Làm tốt lắm! Con hãy luyện thêm bước Nghe 1–2 và Daily Challenge mỗi ngày nhé!";

      const user = window.StorageService.getUser() || { Ma_Lop: "C27", Ten_HS: "Học sinh" };

      const saveRes = await window.StorageService.saveResult({
        Ma_Lop: user.Ma_Lop,
        Ten_HS: user.Ten_HS,
        Loai: "THI_AO",
        Ten_Bai_Hoac_De: test.name,
        Diem_L: `${sL}/5`,
        Diem_RW: `${sRW}/5`,
        Diem_S: `${sS}/5`,
        Tong_Khien_Sao: totalShields,
        Phan_Tram: avgPct,
        Cac_Cau_Sai: state.wrongItems.slice(0, 15).join("; ")
      });

      renderShell(`
        <div class="cert-card" id="cert-capture-area">
          <div class="cert-ribbon">CAMBRIDGE PRE A1 STARTERS • PHÒNG THI ẢO</div>
          <h2 class="cert-title">🏅 CHỨNG NHẬN HOÀN THÀNH BÀI THI</h2>
          <div class="cert-student">${escapeHtml(user.Ten_HS)} <span class="cert-class">(${escapeHtml(user.Ma_Lop)})</span></div>
          <div class="cert-test-name">${escapeHtml(test.name)}</div>

          <div class="cert-shields-grid">
            <div class="cert-skill-box">
              <div class="cs-label">🎧 Listening</div>
              <div class="cs-shields">${"🛡️".repeat(sL)}${"▫️".repeat(5 - sL)}</div>
              <div class="cs-num"><b>${sL}/5</b> khiên (${state.scoreL.correct}/${state.scoreL.total})</div>
            </div>
            <div class="cert-skill-box">
              <div class="cs-label">📖 Reading & Writing</div>
              <div class="cs-shields">${"🛡️".repeat(sRW)}${"▫️".repeat(5 - sRW)}</div>
              <div class="cs-num"><b>${sRW}/5</b> khiên (${state.scoreRW.correct}/${state.scoreRW.total})</div>
            </div>
            <div class="cert-skill-box">
              <div class="cs-label">🎤 Speaking</div>
              <div class="cs-shields">${"🛡️".repeat(sS)}${"▫️".repeat(5 - sS)}</div>
              <div class="cs-num"><b>${sS}/5</b> khiên (${state.scoreS.correct}/${state.scoreS.total})</div>
            </div>
          </div>

          <div class="cert-total">
            TỔNG THÀNH TÍCH: <span>${totalShields} / 15 KHIÊN</span> (${avgPct}%)
          </div>
          <p class="cert-comment">“${comment}”</p>
          <div class="cert-date">Ngày hoàn thành: ${new Date().toLocaleDateString("vi-VN")} • ${saveRes.synced ? "☁️ Đã đồng bộ Google Sheets" : "💾 Đã lưu trên thiết bị"}</div>
        </div>

        <div class="card center-box" style="margin-top:16px;">
          <div class="btn-row">
            <button type="button" class="btn btn-primary" id="btn-download-cert">📸 Tạo thẻ kết quả đẹp (Tải ảnh PNG)</button>
            <button type="button" class="btn btn-outline" id="btn-back-lobby">← Chọn đề thi khác</button>
          </div>
          ${state.wrongItems.length ? `
            <div class="wrong-review-box">
              <h4>📌 Các câu con cần xem lại (${state.wrongItems.length} câu):</h4>
              <ul>${state.wrongItems.map(w => `<li>${escapeHtml(w)}</li>`).join("")}</ul>
            </div>` : ""}
        </div>
      `);

      container.querySelector("#btn-back-lobby").onclick = () => renderLobby(container);
      container.querySelector("#btn-download-cert").onclick = () => {
        downloadCertificatePng({
          student: user.Ten_HS, className: user.Ma_Lop, testName: test.name,
          sL, sRW, sS, totalShields, avgPct, comment
        });
      };
    }

    renderListening();
  }

  function renderExamQuestion(q, skill, currentVal, opts = {}) {
    const val = currentVal || "";
    const promptHtml = (skill === "RW" && opts.lightHints) ? applyLightHintsHtml(q.prompt) : formatBold(q.prompt);

    // Bước 2 Listening: nút nghe riêng từng câu + nút Gợi ý từ khóa
    const step2Extras = (skill === "L" && opts.step === 2) ? `
      <div class="btn-row" style="margin-bottom:8px;">
        <button type="button" class="btn btn-outline btn-xs q-single-speak" data-speech="${escapeAttr(q.prompt.replace(/\*\*/g, ""))}">🔊 Nghe riêng câu này (0.85x)</button>
        ${q.hintVi ? `<button type="button" class="btn btn-outline btn-xs q-hint-toggle">💡 Gợi ý từ khóa</button>` : ""}
      </div>
      ${q.hintVi ? `<div class="q-hint-box hidden">💡 ${escapeHtml(q.hintVi)}</div>` : ""}
    ` : "";

    // Reading Gợi ý nhẹ: hiện gợi ý ngắn ngay bên dưới
    const rwHintInline = (skill === "RW" && opts.lightHints && q.hintVi)
      ? `<div class="rw-inline-hint">💡 Gợi ý nhẹ: ${escapeHtml(q.hintVi)}</div>`
      : "";

    let inputHtml = "";
    if (q.type === "tickcross") {
      inputHtml = `
        <div class="eq-toggle-row">
          <button type="button" class="eq-choice-btn ${val === "tick" ? "selected" : ""}" data-qid="${q.id}" data-val="tick">✓ Đúng (Tick)</button>
          <button type="button" class="eq-choice-btn ${val === "cross" ? "selected" : ""}" data-qid="${q.id}" data-val="cross">✗ Sai (Cross)</button>
        </div>`;
    } else if (q.type === "yesno") {
      inputHtml = `
        <div class="eq-toggle-row">
          <button type="button" class="eq-choice-btn ${val === "yes" ? "selected" : ""}" data-qid="${q.id}" data-val="yes">YES</button>
          <button type="button" class="eq-choice-btn ${val === "no" ? "selected" : ""}" data-qid="${q.id}" data-val="no">NO</button>
        </div>`;
    } else if (q.type === "select") {
      inputHtml = `
        <select class="text-input eq-select" data-qid="${q.id}">
          <option value="">-- Chọn từ trong kho --</option>
          ${(q.options || []).map(o => `<option value="${escapeAttr(o)}" ${val === o ? "selected" : ""}>${escapeHtml(o)}</option>`).join("")}
        </select>`;
    } else if (q.type === "input") {
      inputHtml = `<input type="text" class="text-input eq-input" data-qid="${q.id}" value="${escapeAttr(val)}" placeholder="Gõ đáp án..." autocomplete="off">`;
    } else {
      inputHtml = `
        <div class="eq-options-col">
          ${(q.options || []).map((opt, idx) => {
            const letter = ["A", "B", "C", "D"][idx] || opt;
            return `<button type="button" class="eq-choice-btn ${val === letter ? "selected" : ""}" data-qid="${q.id}" data-val="${letter}">${escapeHtml(opt)}</button>`;
          }).join("")}
        </div>`;
    }

    return `
      <div class="eq-item">
        <div class="eq-prompt">${promptHtml}</div>
        ${step2Extras}
        ${inputHtml}
        ${rwHintInline}
      </div>`;
  }

  function bindQuestionInputs(container, answerMap) {
    container.querySelectorAll(".eq-choice-btn").forEach(btn => {
      btn.onclick = () => {
        const qid = btn.dataset.qid;
        answerMap[qid] = btn.dataset.val;
        container.querySelectorAll(`.eq-choice-btn[data-qid="${qid}"]`).forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
      };
    });
    container.querySelectorAll(".eq-input").forEach(inp => {
      inp.oninput = () => { answerMap[inp.dataset.qid] = inp.value; };
    });
    container.querySelectorAll(".eq-select").forEach(sel => {
      sel.onchange = () => { answerMap[sel.dataset.qid] = sel.value; };
    });
  }

  function gradeParts(parts, answerMap, label) {
    let correct = 0;
    let total = 0;
    const wrongs = [];
    const norm = s => String(s || "").trim().toLowerCase();

    parts.forEach(p => {
      (p.questions || []).forEach(q => {
        total++;
        const userAns = norm(answerMap[q.id]);
        if (q.anyNonEmpty) {
          if (userAns.length > 0) correct++;
          else wrongs.push(`[${label} P${p.part}] ${q.prompt} (Chưa điền)`);
          return;
        }
        const accepted = [q.answer, ...(q.altAnswers || [])].map(norm);
        if (userAns && accepted.includes(userAns)) {
          correct++;
        } else {
          wrongs.push(`[${label} P${p.part}] ${q.prompt.replace(/\*\*/g, "")} → Đáp án: ${q.answer}`);
          if (q.answer && String(q.answer).length >= 2 && !["a", "b", "c", "yes", "no", "tick", "cross"].includes(norm(q.answer))) {
            window.StorageService.addMistake({
              id: `EX_${norm(q.answer)}`,
              word: q.answer,
              vi: q.hintVi || q.prompt.replace(/\*\*/g, ""),
              pos: "exam",
              topicId: "mock"
            });
          }
        }
      });
    });

    return { correct, total, shields: scoreToShields(correct, total), wrongs };
  }

  function downloadCertificatePng(data) {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 720;
    const ctx = canvas.getContext("2d");

    const grad = ctx.createLinearGradient(0, 0, 1080, 720);
    grad.addColorStop(0, "#1e3a8a");
    grad.addColorStop(0.5, "#3b82f6");
    grad.addColorStop(1, "#0ea5e9");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 720);

    ctx.fillStyle = "#ffffff";
    roundRect(ctx, 48, 48, 984, 624, 28);
    ctx.fill();

    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 6;
    roundRect(ctx, 64, 64, 952, 592, 20);
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = "#2563eb";
    ctx.font = "bold 24px sans-serif";
    ctx.fillText("CAMBRIDGE PRE A1 STARTERS • PHÒNG THI ẢO", 540, 122);

    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 40px sans-serif";
    ctx.fillText("CHỨNG NHẬN THÀNH TÍCH", 540, 178);

    ctx.fillStyle = "#d97706";
    ctx.font = "bold 44px sans-serif";
    ctx.fillText(`${data.student} (${data.className})`, 540, 242);

    ctx.fillStyle = "#475569";
    ctx.font = "22px sans-serif";
    ctx.fillText(data.testName, 540, 284);

    [
      { label: "Listening", val: data.sL, x: 220 },
      { label: "Reading & Writing", val: data.sRW, x: 540 },
      { label: "Speaking", val: data.sS, x: 860 }
    ].forEach(sk => {
      ctx.fillStyle = "#f8fafc";
      roundRect(ctx, sk.x - 130, 320, 260, 140, 16);
      ctx.fill();
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = "#334155";
      ctx.font = "bold 22px sans-serif";
      ctx.fillText(sk.label, sk.x, 360);
      ctx.fillStyle = "#f59e0b";
      ctx.font = "bold 36px sans-serif";
      ctx.fillText(`${sk.val} / 5 Khiên`, sk.x, 418);
    });

    ctx.fillStyle = "#fef3c7";
    roundRect(ctx, 180, 490, 720, 74, 16);
    ctx.fill();
    ctx.fillStyle = "#b45309";
    ctx.font = "bold 34px sans-serif";
    ctx.fillText(`TỔNG: ${data.totalShields} / 15 KHIÊN  (${data.avgPct}%)`, 540, 538);

    ctx.fillStyle = "#334155";
    ctx.font = "italic 20px sans-serif";
    ctx.fillText(data.comment.slice(0, 78), 540, 602);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "18px sans-serif";
    ctx.fillText(`Ngày cấp: ${new Date().toLocaleDateString("vi-VN")}`, 540, 638);

    const link = document.createElement("a");
    link.download = `Starters_Cert_${data.student.replace(/\s+/g, "_")}_${data.totalShields}khien.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }
  function escapeAttr(s) { return escapeHtml(s); }

  return {
    getAvailableTests,
    renderLobby,
    clearTimer
  };
})();
