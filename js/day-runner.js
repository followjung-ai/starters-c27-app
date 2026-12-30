/**
 * Luồng BTVN "1 ĐƯỜNG THẲNG" ĐỦ 4 KỸ NĂNG MINI (~12–15 phút/buổi) cho ?day=1 -> ?day=36
 *   1. 🎧 Listening (3–4p):
 *      - Buổi 1–10: Từ vựng 11 chủ đề + Names (đọc tên -> nghỉ 0.6s -> đánh vần chậm) & Numbers
 *      - Buổi 11–26: Succeed in Starters Part 1–4 theo đúng luồng khóa 2 bước (Bước 1 nghe lẻ -> Mở khóa Bước 2)
 *      - Buổi 27–36: Authentic Starters + câu hay sai
 *   2. 📖 Reading (2–3p): 2–3 câu xoay vòng Tick/Cross, Yes/No, 4 ngữ pháp lõi (Highlight từ khóa nhẹ cho nhóm Yeu)
 *   3. ✍️ Writing (2–3p): 2–3 câu Spelling (R&W Part 3) hoặc trả lời ngắn 1–2 từ (R&W Part 5)
 *   4. 🎤 Speaking (2–3p): 2 câu hỏi Speaking ngắn + Nghe mẫu en-GB + Gợi ý ẩn + Ghi âm MediaRecorder + nút "Con đã nói to rồi"
 *   (+ Phần Luyện Thi Chuyên Sâu 1x tự động cộng thêm cho bé có Dang_Ky_Thi = CO!)
 */
window.DayRunner = (function () {
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }
  function escapeAttr(s) { return escapeHtml(s); }

  function formatBold(s) {
    return String(s || "").replace(/\*\*(.+?)\*\*/g, "<strong class='kw-bold'>$1</strong>");
  }

  function formatNumberedPrompt(idx, text) {
    const s = String(text || "").trim();
    if (/^\d+\.\s/.test(s)) return s;
    return `${idx + 1}. ${s}`;
  }

  function resolveTestForPlan(plan) {
    const targetId = (plan && (plan.fullTestId || plan.mockRef)) || "SUCCEED_T1";
    const allTests = (window.MockExam && typeof window.MockExam.getAvailableTests === "function")
      ? window.MockExam.getAvailableTests()
      : [];
    return allTests.find(t => t.id === targetId)
      || allTests.find(t => t.id === "SUCCEED_T1")
      || window.SUCCEED_TEST_1
      || allTests[0]
      || null;
  }

  function renderChoiceOptionsHtml(q, val, btnClass) {
    if (Array.isArray(q.optionImages) && q.optionImages.length > 0) {
      return `
        <div class="p3-cards-grid">
          ${q.optionImages.map(opt => {
            const isSel = val === opt.letter;
            return `
              <button type="button" class="eq-choice-btn p3-img-card ${btnClass} ${isSel ? "selected" : ""}" data-qid="${q.id}" data-val="${opt.letter}" aria-label="Chọn đáp án ${opt.letter}">
                <span class="p3-letter-badge">${opt.letter}</span>
                <div class="p3-card-img-wrap">
                  <img src="${escapeAttr(opt.src)}" alt="Đáp án ${opt.letter}" class="p3-card-img" loading="lazy">
                </div>
              </button>`;
          }).join("")}
        </div>`;
    }
    const opts = Array.isArray(q.options) ? q.options : [];
    return `
      <div class="eq-options-col">
        ${opts.map((o, oi) => {
          const letter = ["A", "B", "C", "D"][oi] || String(oi + 1);
          const optText = typeof o === "object" && o !== null ? (o.label || o.text || o.letter || "") : String(o || "");
          const optVal = /^[A-D]\b/.test(optText) && optText.length <= 2 ? optText.trim() : (optText.startsWith(`${letter}.`) ? letter : optText);
          const displayLabel = optText.startsWith(`${letter}.`) ? optText : `${letter}. ${optText}`;
          const isSel = val === optVal || val === letter;
          return `<button type="button" class="eq-choice-btn ${btnClass} ${isSel ? "selected" : ""}" data-qid="${q.id}" data-val="${escapeAttr(optVal)}">${escapeHtml(displayLabel)}</button>`;
        }).join("")}
      </div>`;
  }

  function stripSpellingHint(s) {
    return String(s || "").replace(/\s*\([A-Za-z](?:-[A-Za-z])+\)/g, "").trim();
  }

  function highlightReading(text) {
    const kwRegex = /\b(a|an|two|three|four|five|in|on|under|next to|behind|in front of|between|is|are|swimming|reading|wearing|playing|eating|running|what colour|how many|where|who|yes|no|red|blue|yellow|green|pink|brown|grey|purple)\b/gi;
    return escapeHtml(text).replace(kwRegex, m => `<mark class="rw-kw-hl">${m}</mark>`);
  }

  /**
   * Tạo gói 4 kỹ năng cá nhân hóa cho Buổi X (?day=X)
   */
  function buildFourSkillPack(dayNum, student) {
    const plan = (window.DAILY_PLAN_36 || []).find(d => d.day === dayNum) || window.DAILY_PLAN_36[0];
    const level = (student && student.Trinh_Do) || "Trung_Binh";
    const track = window.StorageService.getStudentTrack(student);
    const isExamPrep = track === "exam";
    const hasFullTest = isExamPrep || (dayNum % 3 === 0);
    const defaultRate = level === "Yeu" ? 0.75 : level === "Kha" ? 1.0 : 0.85;
    const showLightHints = level !== "Kha";

    const allPool = window.StudyEngine.getAllVocabFlat();
    const topicWords = shuffle(window.StudyEngine.getWordsForTopics(plan.topics));
    const mistakes = window.StudyEngine.buildMistakeReviewQuestions().slice(0, level === "Yeu" ? 3 : 2);

    const fullTest = resolveTestForPlan(plan);
    const rwSource = (fullTest && fullTest.readingWriting && Array.isArray(fullTest.readingWriting.parts))
      ? fullTest.readingWriting
      : (window.SUCCEED_TEST_1 ? window.SUCCEED_TEST_1.readingWriting : null);

    // ---- 1. LISTENING ----
    let listening = { type: "linear", items: [], succeedPart: null };
    if (plan.listenMode && plan.listenMode.startsWith("succeed_p")) {
      const pNum = parseInt(plan.listenMode.replace("succeed_p", ""), 10) || 1;
      const testParts = (fullTest && fullTest.listening && Array.isArray(fullTest.listening.parts)) ? fullTest.listening.parts : [];
      const sp = testParts.find(x => x.part === pNum && Array.isArray(x.step1Clips) && x.step1Clips.length > 0)
        || (window.SUCCEED_TEST_1 && window.SUCCEED_TEST_1.listening.parts.find(x => x.part === pNum));
      if (sp) {
        listening = { type: "gated_succeed", succeedPart: sp };
      }
    }

    if (listening.type === "linear") {
      const lItems = [];
      // Chèn câu từ Hộp từ hay quên (~30%)
      mistakes.slice(0, 1).forEach(m => {
        lItems.push({
          id: `D${dayNum}_LM_${m.id}`,
          isMistakeItem: true,
          mistakeId: m.mistakeId,
          tag: "📌 Hộp từ hay quên",
          kind: "ear_phrase",
          word: m.word,
          vi: m.vi,
          topicId: m.topicId,
          prompt_vi: "Nghe giọng Anh-Anh và chọn đúng từ con nghe được:",
          audio_text_en: `Look at the ${m.word}. ${m.word}.`,
          options: shuffle([m.word, ...shuffle(allPool.filter(x => x.word !== m.word)).slice(0, 3).map(d => d.word)]),
          answer: m.word
        });
      });

      // Luôn có câu đánh vần Names (đọc tên -> nghỉ 0.6s -> đánh vần chậm) hoặc Số đếm
      const nm = shuffle(window.VOCAB_TOPICS.names.words)[0];
      lItems.push({
        id: `D${dayNum}_L_NAME_${nm.word}`,
        tag: "🎧 Nghe đánh vần Names",
        kind: "ear_spell",
        word: nm.word,
        vi: nm.vi,
        topicId: "names",
        prompt_vi: "Nghe tên riêng (đọc tên → đánh vần từng chữ cái) và gõ đúng tên:",
        audio_text_en: nm.word,
        answer: nm.word
      });

      if (plan.listenMode === "vocab_numbers") {
        const numObj = shuffle(window.STARTERS_NUMBERS)[0];
        lItems.push({
          id: `D${dayNum}_L_NUM_${numObj.num}`,
          tag: "🎧 Nghe số đếm (1–20)",
          kind: "ear_number",
          word: numObj.num,
          vi: `${numObj.vi} (${numObj.word})`,
          topicId: "school",
          prompt_vi: "Nghe số đếm tiếng Anh và gõ chữ số (VD: 12):",
          audio_text_en: `Number ${numObj.word}. ${numObj.word}.`,
          answer: numObj.num,
          altAnswers: [numObj.word]
        });
      }

      const lTarget = level === "Yeu" ? 3 : level === "Kha" ? 5 : 4;
      topicWords.slice(0, Math.max(1, lTarget - lItems.length)).forEach(w => {
        const dist = shuffle(allPool.filter(x => x.word !== w.word)).slice(0, 3);
        lItems.push({
          id: `D${dayNum}_L_${w.word}`,
          tag: `🎧 Nghe từ vựng • ${w.topicName}`,
          kind: "ear_phrase",
          word: w.word,
          vi: w.vi,
          topicId: w.topicId,
          prompt_vi: "Nghe câu tiếng Anh và chọn từ khóa con nghe được:",
          audio_text_en: `I can see a ${w.word}. ${w.word}.`,
          options: shuffle([w.word, ...dist.map(d => d.word)]),
          answer: w.word
        });
      });

      listening.items = lItems;
    }

    // ---- 2. READING (2–3 câu xoay vòng Tick/Cross, Yes/No, 4 Ngữ pháp lõi — giữ nguyên ảnh & cấu trúc gốc) ----
    const readingItems = [];
    const rCount = level === "Yeu" ? 2 : 3;
    const grammarQs = window.StudyEngine.generateGrammarExercise(plan.grammar);
    if (plan.readType === "tickcross" && rwSource && rwSource.parts[0]) {
      const p1 = rwSource.parts[0];
      const sample = shuffle(p1.questions || []);
      sample.slice(0, 2).forEach(q => readingItems.push({ ...q, id: `D${dayNum}_R_${q.id}`, kind: "tickcross", sceneImage: q.image || p1.sceneImage || "", tag: "📖 R&W Part 1 (Tick/Cross)" }));
      if (grammarQs[0] && readingItems.length < rCount) readingItems.push({ ...grammarQs[0], id: `D${dayNum}_RG_1` });
    } else if (plan.readType === "yesno" && rwSource && rwSource.parts[1]) {
      const p2 = rwSource.parts[1];
      const sample = shuffle(p2.questions || []);
      sample.slice(0, 2).forEach(q => readingItems.push({ ...q, id: `D${dayNum}_R_${q.id}`, kind: "yesno", sceneImage: q.image || p2.sceneImage || "", tag: "📖 R&W Part 2 (Yes/No)" }));
      if (grammarQs[0] && readingItems.length < rCount) readingItems.push({ ...grammarQs[0], id: `D${dayNum}_RG_1` });
    } else {
      grammarQs.slice(0, rCount).forEach((q, i) => readingItems.push({ ...q, id: `D${dayNum}_RG_${i}` }));
    }

    // ---- 3. WRITING (2–3 câu Spelling Part 3 hoặc trả lời 1–2 từ Part 5 + Hộp từ hay quên) ----
    const writingItems = [];
    const wCount = level === "Yeu" ? 2 : 3;
    if (mistakes[1]) {
      const m = mistakes[1];
      writingItems.push({
        id: `D${dayNum}_WM_${m.id}`,
        isMistakeItem: true,
        mistakeId: m.mistakeId,
        tag: "📌 Spelling (Hộp từ hay quên)",
        kind: "spelling",
        word: m.word,
        vi: m.vi,
        topicId: m.topicId,
        prompt_vi: `Sắp xếp chữ cái thành từ tiếng Anh có nghĩa: "${m.vi}"`,
        audio_text_en: m.word,
        scrambled: shuffle(String(m.word || "").replace(/\s+/g, "").toLowerCase().split("")),
        answer: m.word
      });
    }
    if (plan.writeType === "short1" && rwSource && rwSource.parts[4]) {
      const p5 = rwSource.parts[4];
      const p5Qs = shuffle(p5.questions || []);
      p5Qs.slice(0, Math.max(1, wCount - writingItems.length)).forEach(q => {
        writingItems.push({
          ...q,
          id: `D${dayNum}_W5_${q.id}`,
          tag: "✍️ R&W Part 5 (Trả lời 1 từ)",
          kind: "input",
          word: q.answer,
          vi: q.hintVi || "",
          topicId: "writing",
          sceneImage: q.image || p5.sceneImage || "",
          prompt_vi: q.prompt,
          audio_text_en: q.prompt.replace(/→.*$/, "").replace(/^\d+\.\s*/, ""),
          answer: q.answer,
          altAnswers: q.altAnswers || []
        });
      });
    } else {
      topicWords.slice(0, Math.max(1, wCount - writingItems.length)).forEach(w => {
        writingItems.push({
          id: `D${dayNum}_WSP_${w.word}`,
          tag: `✍️ Spelling • ${w.topicName}`,
          kind: "spelling",
          word: w.word,
          vi: w.vi,
          topicId: w.topicId,
          prompt_vi: `Sắp xếp chữ cái thành từ tiếng Anh có nghĩa: "${w.vi}"`,
          audio_text_en: w.word,
          scrambled: shuffle(w.word.replace(/\s+/g, "").toLowerCase().split("")),
          answer: w.word
        });
      });
    }

    // ---- 4. SPEAKING (2 câu hỏi ngắn chuẩn Pre A1 Starters + Ghi âm MediaRecorder) ----
    const w1 = topicWords[0] || { word: "apple", vi: "quả táo" };
    const w2 = topicWords[1] || { word: "book", vi: "quyển sách" };
    const speakingItems = [
      {
        id: `D${dayNum}_S1`,
        questionEn: `Look at the picture. What's this? (${w1.word}) What colour is it?`,
        audio_text_en: `Look at the picture. What is this? What colour is it?`,
        sampleAnswer: `It's a ${w1.word}. It's red / blue / yellow.`,
        hintVi: `Trả lời ngắn: It's a ${w1.word} (${w1.vi}). Sau đó nói màu sắc của nó.`
      },
      {
        id: `D${dayNum}_S2`,
        questionEn: `Do you like ${w2.word}? How many ${w2.word}s have you got?`,
        audio_text_en: `Do you like ${w2.word}? How many have you got?`,
        sampleAnswer: `Yes, I do! I've got two.`,
        hintVi: `Trả lời: Yes, I do / No, I don't. Sau đó nói số lượng (one, two, three...).`
      }
    ];

    // ---- 5. ĐỀ FULL 4 KỸ NĂNG (mode=exam) ----
    // Không cắt xén câu lẻ từ bộ đề; chạy nguyên vẹn bộ đề gốc qua MockExam (mode=exam)
    const examBonus = [];

    return {
      plan,
      fullTest,
      level,
      track,
      isExamPrep,
      hasFullTest,
      defaultRate,
      showLightHints,
      listening,
      readingItems,
      writingItems,
      speakingItems,
      examBonus
    };
  }

  function launch(rootEl, opts) {
    const student = opts.student;
    const isReview = opts.mode === "review";
    const dayNum = opts.dayNum || 1;
    const dayKey = isReview ? `REVIEW_${student.Ma_HS}` : `DAY4S_${dayNum}`;
    const saved = window.StorageService.getDayProgress(dayKey);

    // Nếu là chế độ ôn bù riêng (?review=1) -> chạy nhanh danh sách câu hay quên
    if (isReview) {
      const mqs = window.StudyEngine.buildMistakeReviewQuestions();
      const qs = mqs.length ? mqs : window.StudyEngine.generateDailyChallenge();
      window.StudyEngine.renderExercise(
        rootEl,
        qs,
        { title: `🔁 Ôn bù riêng cho ${student.Ten_HS}`, isMistakeMode: true },
        async result => {
          if (result) {
            await window.StorageService.saveResult({
              Ma_Lop: student.Ma_Lop,
              Ten_HS: student.Ten_HS,
              Loai: "BTVN",
              Ten_Bai_Hoac_De: `Ôn bù riêng (${new Date().toLocaleDateString("vi-VN")})`,
              Tong_Khien_Sao: result.stars,
              Phan_Tram: result.pct,
              Cac_Cau_Sai: result.wrongWords.join("; ")
            });
          }
          if (opts.onExit) opts.onExit();
        }
      );
      return;
    }

    const pack = buildFourSkillPack(dayNum, student);

    if (saved && saved.stage && saved.stage !== "DONE") {
      rootEl.innerHTML = `
        <div class="straight-shell">
          <div class="straight-topbar">
            <div class="straight-user">
              <b>🧒 ${escapeHtml(student.Ten_HS)}</b>
              ${pack.isExamPrep ? `<span class="badge badge-gold">Chế độ Luyện thi ⭐</span>` : ""}
              <span class="muted">• Buổi ${dayNum}/36</span>
            </div>
            <button type="button" class="btn btn-outline btn-xs" id="sr-exit">Thoát</button>
          </div>
          <div class="card center-box" style="max-width:520px;margin:28px auto;">
            <div class="big-emoji">📌</div>
            <h3>Con đang làm dở Buổi ${dayNum} (4 kỹ năng)!</h3>
            <p class="muted">Con đang dừng ở phần <b>${saved.stage}</b>. Con muốn làm tiếp hay làm lại từ đầu?</p>
            <div class="btn-row" style="justify-content:center;">
              <button type="button" class="btn btn-primary" id="sr-resume">▶ Làm tiếp ngay</button>
              <button type="button" class="btn btn-outline" id="sr-restart">🔄 Làm lại từ đầu</button>
            </div>
          </div>
        </div>
      `;
      rootEl.querySelector("#sr-exit").onclick = () => opts.onExit && opts.onExit();
      rootEl.querySelector("#sr-resume").onclick = () => runFourSkills(rootEl, dayKey, pack, saved, student, opts);
      rootEl.querySelector("#sr-restart").onclick = () => {
        window.StorageService.clearDayProgress(dayKey);
        runFourSkills(rootEl, dayKey, pack, null, student, opts);
      };
      return;
    }

    runFourSkills(rootEl, dayKey, pack, null, student, opts);
  }

  function runFourSkills(rootEl, dayKey, pack, resume, student, opts) {
    const state = {
      stage: (resume && resume.stage) || "L", // L -> R -> W -> S -> BONUS -> DONE
      lStep: (resume && resume.lStep) || 1,   // cho Succeed 2 bước
      lUnlocked: !!(resume && resume.lUnlocked),
      s1Ans: (resume && resume.s1Ans) || {},
      s1Chk: (resume && resume.s1Chk) || {},
      ansL: (resume && resume.ansL) || {},
      chkL: (resume && resume.chkL) || {},
      ansR: (resume && resume.ansR) || {},
      chkR: (resume && resume.chkR) || {},
      ansW: (resume && resume.ansW) || {},
      chkW: (resume && resume.chkW) || {},
      ansB: (resume && resume.ansB) || {},
      chkB: (resume && resume.chkB) || {},
      spDone: (resume && resume.spDone) || {},
      spRecs: {},
      wrongItems: (resume && resume.wrongItems) || [],
      rate: pack.defaultRate
    };

    function save() {
      window.StorageService.saveDayProgress(dayKey, {
        stage: state.stage,
        lStep: state.lStep,
        lUnlocked: state.lUnlocked,
        s1Ans: state.s1Ans,
        s1Chk: state.s1Chk,
        ansL: state.ansL,
        chkL: state.chkL,
        ansR: state.ansR,
        chkR: state.chkR,
        ansW: state.ansW,
        chkW: state.chkW,
        ansB: state.ansB,
        chkB: state.chkB,
        spDone: state.spDone,
        wrongItems: state.wrongItems
      });
    }

    function checkVal(q, val) {
      const norm = s => String(s || "").trim().toLowerCase().replace(/\s+/g, "");
      const u = norm(val);
      if (!u) return null;
      const acc = [q.answer, ...(q.altAnswers || [])].map(norm);
      return acc.includes(u) ? "correct" : "wrong";
    }

    function recordWrongIfNeeded(q, isOk) {
      if (isOk) {
        if (q.isMistakeItem && q.mistakeId) window.StorageService.recordMistakeReview(q.mistakeId, true);
      } else {
        if (q.isMistakeItem && q.mistakeId) window.StorageService.recordMistakeReview(q.mistakeId, false);
        else {
          window.StorageService.addMistake({
            id: `W_${String(q.word || q.answer || q.id).toLowerCase()}`,
            word: q.word || q.answer,
            vi: q.vi || q.prompt_vi || q.prompt || "",
            pos: q.pos || q.kind,
            topicId: q.topicId || "general"
          });
        }
      }
    }

    function renderFrame(bodyHtml) {
      const stages = ["L", "R", "W", "S"];
      const stepIdx = Math.max(0, stages.indexOf(state.stage));
      const pct = state.stage === "DONE" ? 100 : Math.round(((stepIdx + 0.25) / (pack.isExamPrep ? 5 : 4)) * 100);

      rootEl.innerHTML = `
        <div class="straight-shell">
          <div class="straight-topbar">
            <div class="straight-user">
              <b>🧒 ${escapeHtml(student.Ten_HS)}</b>
              ${pack.isExamPrep
                ? `<span class="badge badge-gold">⭐ Nhóm Thi • Combo + Full Test</span>`
                : pack.hasFullTest
                  ? `<span class="badge badge-accent">📘 Nhóm Không Thi • Chu kỳ 3 buổi (+ Full Test)</span>`
                  : `<span class="badge">📘 Nhóm Không Thi</span>`}
              <span class="muted">• Buổi ${pack.plan.day}/36: ${escapeHtml(pack.plan.comboLabel || pack.plan.title)}</span>
            </div>
            <button type="button" class="btn btn-outline btn-xs" id="sr-exit">Thoát</button>
          </div>

          <div class="day-4skill-stepper">
            <div class="d4-pill ${state.stage === "L" ? "active" : stepIdx > 0 ? "done" : ""}">1. 🎧 Listening</div>
            <div class="d4-pill ${state.stage === "R" ? "active" : stepIdx > 1 ? "done" : ""}">2. 📖 Reading</div>
            <div class="d4-pill ${state.stage === "W" ? "active" : stepIdx > 2 ? "done" : ""}">3. ✍️ Writing</div>
            <div class="d4-pill ${state.stage === "S" ? "active" : stepIdx > 3 ? "done" : ""}">4. 🎤 Speaking</div>
            ${pack.isExamPrep ? `<div class="d4-pill ${state.stage === "BONUS" ? "active" : state.stage === "DONE" ? "done" : ""}">⭐ Thi thật</div>` : ""}
          </div>

          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div id="d4-body">${bodyHtml}</div>
        </div>
      `;

      rootEl.querySelector("#sr-exit").onclick = () => {
        window.SpeechService.stopAllAudio();
        save();
        if (opts.onExit) opts.onExit();
      };
    }

    // ==================== 1. LISTENING ====================
    function renderListening() {
      state.stage = "L";
      save();
      window.SpeechService.stopAllAudio();

      if (pack.listening.type === "gated_succeed") {
        const sp = pack.listening.succeedPart;
        if (state.lStep === 1) {
          const okC = sp.step1Clips.filter(c => state.s1Chk[c.id] === "correct").length;
          const anyC = sp.step1Clips.some(c => !!state.s1Chk[c.id]);
          renderFrame(`
            <div class="card gated-step1-card">
              <div class="gated-head">
                <div>
                  <h3>🎧 Phần 1 – Listening: ${escapeHtml(sp.title)}</h3>
                  <span class="badge badge-accent">🔒 Bước 1/2: Nghe hiểu câu lẻ từ MP3 gốc (đạt ≥80% để mở khóa Bước 2)</span>
                </div>
                ${state.lUnlocked ? `<button type="button" class="btn btn-success btn-sm" id="d4-go-l2">🔓 Sang Bước 2 →</button>` : ""}
              </div>
              <div class="step1-clips-list">
                ${sp.step1Clips.map((c, idx) => {
                  const selIdx = state.s1Ans[c.id];
                  const st = state.s1Chk[c.id] || "";
                  return `
                    <div class="s1-clip-item ${st === "correct" ? "eq-correct" : st === "wrong" ? "eq-wrong" : ""}">
                      <div class="q-clip-bar">
                        <button type="button" class="btn btn-primary btn-xs d4-s1-play" data-cid="${c.id}">▶ Nghe câu ${idx + 1} (tự lặp)</button>
                        <button type="button" class="btn btn-outline btn-xs d4-rate">${state.rate <= 0.8 ? "0.75x" : "1x"}</button>
                        <button type="button" class="btn btn-outline btn-xs d4-stop">⏸ Dừng lặp</button>
                        ${c.isNameSpelling ? `<button type="button" class="btn btn-outline btn-xs d4-spell" data-cid="${c.id}" data-w="${escapeAttr(c.spellWord)}">🔤 Đánh vần</button>` : ""}
                        <button type="button" class="btn btn-outline btn-xs d4-script-btn">👁 Hiện chữ</button>
                        ${st === "correct" ? `<span class="inst-ok">✅ Đúng!</span>` : st === "wrong" ? `<span class="inst-err">❌ Nghe lại!</span>` : ""}
                      </div>
                      <div class="q-script-box hidden">${formatBold(c.scriptEn)}</div>
                      <div class="eq-options-col">
                        ${c.optionsVi.map((opt, oi) => {
                          const isChosen = String(selIdx) === String(oi) || selIdx === opt;
                          let optCls = isChosen ? "selected" : "";
                          if (isChosen && st === "correct") optCls = "selected opt-correct";
                          else if (isChosen && st === "wrong") optCls = "selected opt-wrong";
                          const displayOpt = opt;
                          return `<button type="button" class="eq-choice-btn d4-s1-opt ${optCls}" data-cid="${c.id}" data-oidx="${oi}" data-full-opt="${escapeAttr(opt)}">${String.fromCharCode(65 + oi)}. <span class="s1-opt-text">${escapeHtml(displayOpt)}</span> ${isChosen && st === "correct" ? "✅" : isChosen && st === "wrong" ? "❌" : ""}</button>`;
                        }).join("")}
                      </div>
                    </div>`;
                }).join("")}
              </div>
              <div class="step1-footer">
                <button type="button" class="btn btn-primary" id="d4-check-s1">✅ OK - Kiểm tra Bước 1</button>
                ${anyC && !state.lUnlocked ? `<div class="fb-err" style="margin-top:8px;">Con đúng <b>${okC}/${sp.step1Clips.length}</b> câu (cần ≥80%). Nghe lại câu đỏ rồi bấm kiểm tra lại nhé!</div>` : ""}
                ${state.lUnlocked ? `<div class="fb-ok" style="margin-top:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><span>🎉 Đã mở khóa Bước 2!</span><button type="button" class="btn btn-success" id="d4-go-l2-bot">🔓 Tiếp tục → Mở khóa Bước 2</button></div>` : ""}
              </div>
            </div>
          `);

          rootEl.querySelectorAll(".d4-s1-play").forEach(btn => {
            btn.onclick = () => {
              const c = sp.step1Clips.find(x => x.id === btn.dataset.cid);
              if (!c) return;
              window.SpeechService.startMp3SegmentLoop({
                audioUrl: sp.audioUrl, startSec: c.start, endSec: c.end,
                scriptText: (c.scriptEn || "").replace(/\*\*/g, ""),
                rate: state.rate, pauseMs: 2500, isNameSpelling: !!c.isNameSpelling, spellWord: c.spellWord || "",
                buttonEl: btn
              });
            };
          });
          rootEl.querySelectorAll(".d4-stop").forEach(b => (b.onclick = () => window.SpeechService.stopAllAudio()));
          rootEl.querySelectorAll(".d4-rate").forEach(b => {
            b.onclick = () => {
              state.rate = state.rate <= 0.8 ? 1.0 : 0.75;
              rootEl.querySelectorAll(".d4-rate").forEach(x => (x.textContent = state.rate <= 0.8 ? "0.75x" : "1x"));
            };
          });
          rootEl.querySelectorAll(".d4-spell").forEach(b => (b.onclick = () => {
            const c = sp.step1Clips.find(x => x.id === b.dataset.cid);
            if (sp.audioUrl && c) {
              const sStart = typeof c.spellStart === "number" ? c.spellStart : c.start;
              const sEnd = typeof c.spellEnd === "number" ? c.spellEnd : c.end;
              window.SpeechService.playQuestionClip({
                audioUrl: sp.audioUrl,
                startSec: sStart,
                endSec: sEnd,
                scriptText: (c.scriptEn || "").replace(/\*\*/g, ""),
                rate: state.rate || 0.85,
                isNameSpelling: true,
                spellWord: c.spellWord || b.dataset.w || "",
                buttonEl: b
              });
              return;
            }
            window.SpeechService.stopAllAudio();
            window.SpeechService.spellLettersOnly(b.dataset.w, 0.78);
          }));
          rootEl.querySelectorAll(".d4-script-btn").forEach(b => (b.onclick = () => {
            const item = b.closest(".s1-clip-item");
            const box = item?.querySelector(".q-script-box");
            if (!box) return;
            const willShow = box.classList.contains("hidden");
            box.classList.toggle("hidden");
            item.querySelectorAll(".d4-s1-opt").forEach(ob => {
              const span = ob.querySelector(".s1-opt-text");
              if (!span) return;
              const cid = ob.dataset.cid;
              const isChecked = !!(cid && state.s1Chk[cid]);
              const full = ob.dataset.fullOpt || span.textContent;
              span.textContent = full;
            });
          }));
          rootEl.querySelectorAll(".d4-s1-opt").forEach(b => {
            b.onclick = () => {
              window.SpeechService.stopAllAudio();
              state.s1Ans[b.dataset.cid] = Number(b.dataset.oidx);
              delete state.s1Chk[b.dataset.cid];
              rootEl.querySelectorAll(`.d4-s1-opt[data-cid="${b.dataset.cid}"]`).forEach(x => x.classList.remove("selected", "opt-correct", "opt-wrong"));
              b.classList.add("selected");
              save();
            };
          });
          rootEl.querySelector("#d4-check-s1").onclick = () => {
            window.SpeechService.stopAllAudio();
            let ok = 0;
            sp.step1Clips.forEach(c => {
              const correctIdx = c.optionsVi.indexOf(c.answerVi);
              const chosen = state.s1Ans[c.id];
              const isOk = (chosen !== undefined && chosen !== "" && (Number(chosen) === correctIdx || chosen === c.answerVi));
              state.s1Chk[c.id] = isOk ? "correct" : "wrong";
              if (isOk) ok++;
            });
            if (Math.round((ok / sp.step1Clips.length) * 100) >= 80) state.lUnlocked = true;
            save();
            renderListening();
          };
          const goL2 = () => { window.SpeechService.stopAllAudio(); state.lStep = 2; save(); renderListening(); };
          if (rootEl.querySelector("#d4-go-l2")) rootEl.querySelector("#d4-go-l2").onclick = goL2;
          if (rootEl.querySelector("#d4-go-l2-bot")) rootEl.querySelector("#d4-go-l2-bot").onclick = goL2;
          return;
        }

        // Bước 2: Tương tác nối dây / tô màu / điền đáp án Succeed
        renderFrame(`
          <div class="card">
            <div class="gated-head">
              <div>
                <h3>🎧 Phần 1 – Listening (Bước 2): ${escapeHtml(sp.title)}</h3>
                <span class="badge badge-done">🔓 Bước 2/2: Tương tác trên tranh 2D</span>
              </div>
              <button type="button" class="btn btn-outline btn-xs" id="d4-back-l1">← Quay lại Bước 1</button>
            </div>
            <div id="d4-mp3-slot" style="margin:10px 0;"></div>
            ${sp.part === 1 ? `<div id="d4-scene-p1"></div>` : ""}
            ${sp.part === 4 ? `<div id="d4-scene-p4"></div>` : ""}
            <div class="exam-questions">
              ${sp.questions.map((q, i) => {
                const val = state.ansL[q.id] || "";
                const st = state.chkL[q.id] || "";
                return `
                  <div class="eq-item ${st === "correct" ? "eq-correct" : st === "wrong" ? "eq-wrong" : ""}" data-qid="${q.id}">
                    <div class="eq-prompt">${formatBold(formatNumberedPrompt(i, q.prompt))}</div>
                    <div class="q-clip-bar">
                      <button type="button" class="btn btn-primary btn-xs d4-q-play" data-qid="${q.id}">▶ Nghe câu ${i + 1}</button>
                      ${st === "correct" ? `<span class="inst-ok">✅ Đúng rồi!</span>` : st === "wrong" ? `<span class="inst-err">❌ Nghe lại nhé!</span>` : ""}
                    </div>
                    ${q.type === "svg_match" || q.type === "svg_colour"
                      ? `<div class="muted">${val ? `Đã chọn trên tranh: <b>${escapeHtml(val)}</b>` : "👆 Bấm trực tiếp vào nút số trên tranh 2D ở trên"}</div>`
                      : q.type === "input"
                        ? `<div class="input-answer-row"><input type="text" class="text-input d4-l-inp" data-qid="${q.id}" value="${escapeAttr(val)}" placeholder="Gõ đáp án..."><button type="button" class="btn btn-outline btn-xs d4-l-chk" data-qid="${q.id}">✓ Kiểm tra</button></div>`
                        : renderChoiceOptionsHtml(q, val, "d4-l-opt")
                    }
                  </div>`;
              }).join("")}
            </div>
            <div class="exam-footer-actions">
              <button type="button" class="btn btn-primary btn-lg" id="d4-next-R">Tiếp sang Phần 2: 📖 Reading →</button>
            </div>
          </div>
        `);

        window.SpeechService.mountAudioPlayer(rootEl.querySelector("#d4-mp3-slot"), { audioUrl: sp.audioUrl, fallbackSpeech: sp.fallbackSpeech, isExamMode: false });
        if (sp.part === 1 && window.SceneRenderer) {
          window.SceneRenderer.mountPart1Scene(rootEl.querySelector("#d4-scene-p1"), sp.sceneKey, sp.idPrefix, state.ansL, state.chkL, false, m => {
            sp.questions.forEach(q => {
              state.ansL[q.id] = m[q.id] || "";
              state.chkL[q.id] = checkVal(q, state.ansL[q.id]);
            });
            save();
            renderListening();
          });
        }
        if (sp.part === 4 && window.SceneRenderer) {
          window.SceneRenderer.mountPart4Scene(rootEl.querySelector("#d4-scene-p4"), sp.sceneKey, sp.idPrefix, state.ansL, state.chkL, false, cols => {
            sp.questions.forEach(q => {
              state.ansL[q.id] = cols[q.id] || "";
              state.chkL[q.id] = checkVal(q, state.ansL[q.id]);
            });
            save();
            renderListening();
          });
        }
        rootEl.querySelectorAll(".d4-q-play").forEach(b => {
          b.onclick = () => {
            const q = sp.questions.find(x => x.id === b.dataset.qid);
            if (q) window.SpeechService.playQuestionClip({ audioUrl: sp.audioUrl, startSec: q.audioSegment?.start, endSec: q.audioSegment?.end, scriptText: (q.script || "").replace(/\*\*/g, ""), rate: state.rate });
          };
        });
        rootEl.querySelectorAll(".d4-l-inp").forEach(inp => (inp.oninput = () => { state.ansL[inp.dataset.qid] = inp.value; save(); }));
        rootEl.querySelectorAll(".d4-l-chk").forEach(b => {
          b.onclick = () => {
            const q = sp.questions.find(x => x.id === b.dataset.qid);
            state.chkL[q.id] = checkVal(q, state.ansL[q.id]);
            save();
            renderListening();
          };
        });
        rootEl.querySelectorAll(".d4-l-opt").forEach(b => {
          b.onclick = () => {
            const q = sp.questions.find(x => x.id === b.dataset.qid);
            state.ansL[q.id] = b.dataset.val;
            state.chkL[q.id] = checkVal(q, b.dataset.val);
            save();
            renderListening();
          };
        });
        rootEl.querySelector("#d4-back-l1").onclick = () => { state.lStep = 1; save(); renderListening(); };
        rootEl.querySelector("#d4-next-R").onclick = () => {
          sp.questions.forEach(q => {
            const ok = checkVal(q, state.ansL[q.id]) === "correct";
            recordWrongIfNeeded(q, ok);
            if (!ok) state.wrongItems.push(`Listening: ${q.prompt.replace(/\*\*/g, "")} → ${q.answer}`);
          });
          renderReading();
        };
        return;
      }

      // Linear Listening (Buổi 1–10 & 27–36): Autoplay + Auto-Repeat 2.5s
      const items = pack.listening.items;
      renderFrame(`
        <div class="card">
          <h3>🎧 Phần 1 – Listening (${items.length} câu • Tự phát & lặp tiếng Anh)</h3>
          <p class="muted">Bấm <b>▶ Nghe (tự lặp)</b> hoặc nghe câu đầu tự phát, chọn đáp án rồi sang Phần 2 Reading!</p>
          <div class="exam-questions">
            ${items.map((q, i) => {
              const val = state.ansL[q.id] || "";
              const st = state.chkL[q.id] || "";
              return `
                <div class="eq-item ${st === "correct" ? "eq-correct" : st === "wrong" ? "eq-wrong" : ""}">
                  <div class="eq-prompt">${escapeHtml(formatNumberedPrompt(i, q.prompt_vi))}</div>
                  <div class="q-clip-bar">
                    <button type="button" class="btn btn-primary btn-xs d4-lin-play" data-qid="${q.id}">▶ Nghe (tự lặp)</button>
                    <button type="button" class="btn btn-outline btn-xs d4-stop">⏸ Dừng lặp</button>
                    ${q.kind === "ear_spell" ? `<button type="button" class="btn btn-outline btn-xs d4-spell" data-w="${escapeAttr(q.audio_text_en)}">🔤 Nghe lại đánh vần</button>` : ""}
                    ${st === "correct" ? `<span class="inst-ok">✅ Đúng rồi!</span>` : st === "wrong" ? `<span class="inst-err">❌ Nghe lại nhé!</span>` : ""}
                  </div>
                  ${q.kind === "ear_phrase"
                    ? `<div class="options-grid">${q.options.map((o, oi) => `<button type="button" class="eq-choice-btn d4-lin-opt ${val === o ? "selected" : ""}" data-qid="${q.id}" data-val="${escapeAttr(o)}">${String.fromCharCode(65 + oi)}. ${escapeHtml(o)}</button>`).join("")}</div>`
                    : `<div class="input-answer-row"><input type="text" class="text-input d4-lin-inp" data-qid="${q.id}" value="${escapeAttr(val)}" placeholder="Gõ đáp án..."><button type="button" class="btn btn-outline btn-xs d4-lin-chk" data-qid="${q.id}">✓ Kiểm tra</button></div>`
                  }
                </div>`;
            }).join("")}
          </div>
          <div class="exam-footer-actions">
            <button type="button" class="btn btn-primary btn-lg" id="d4-next-R">Tiếp sang Phần 2: 📖 Reading →</button>
          </div>
        </div>
      `);

      const playItem = q => {
        if (!q) return;
        window.SpeechService.startAutoLoop(q.audio_text_en, { mode: q.kind === "ear_spell" ? "spell" : "normal", rate: state.rate, pauseMs: 2500 });
      };
      // Autoplay câu đầu chưa làm
      const firstTodo = items.find(q => !state.ansL[q.id]);
      if (firstTodo) setTimeout(() => playItem(firstTodo), 250);

      rootEl.querySelectorAll(".d4-lin-play").forEach(b => (b.onclick = () => playItem(items.find(x => x.id === b.dataset.qid))));
      rootEl.querySelectorAll(".d4-stop").forEach(b => (b.onclick = () => window.SpeechService.stopAllAudio()));
      rootEl.querySelectorAll(".d4-spell").forEach(b => (b.onclick = () => { window.SpeechService.stopAllAudio(); window.SpeechService.spellLettersOnly(b.dataset.w, 0.78); }));
      rootEl.querySelectorAll(".d4-lin-opt").forEach(b => {
        b.onclick = () => {
          window.SpeechService.stopAllAudio();
          const q = items.find(x => x.id === b.dataset.qid);
          state.ansL[q.id] = b.dataset.val;
          state.chkL[q.id] = checkVal(q, b.dataset.val);
          save();
          renderListening();
        };
      });
      rootEl.querySelectorAll(".d4-lin-inp").forEach(inp => (inp.oninput = () => { state.ansL[inp.dataset.qid] = inp.value; save(); }));
      rootEl.querySelectorAll(".d4-lin-chk").forEach(b => {
        b.onclick = () => {
          window.SpeechService.stopAllAudio();
          const q = items.find(x => x.id === b.dataset.qid);
          state.chkL[q.id] = checkVal(q, state.ansL[q.id]);
          save();
          renderListening();
        };
      });
      rootEl.querySelector("#d4-next-R").onclick = () => {
        window.SpeechService.stopAllAudio();
        items.forEach(q => {
          const ok = checkVal(q, state.ansL[q.id]) === "correct";
          recordWrongIfNeeded(q, ok);
          if (!ok) state.wrongItems.push(`Listening: ${q.word} (${q.answer})`);
        });
        renderReading();
      };
    }

    // ==================== 2. READING ====================
    function renderReading() {
      state.stage = "R";
      save();
      const items = pack.readingItems;
      renderFrame(`
        <div class="card">
          <h3>📖 Phần 2 – Reading (${items.length} câu • 2–3 phút)</h3>
          <p class="muted">${pack.showLightHints ? "💡 Đã bật Highlight từ khóa nhẹ giúp con đọc nhanh và chính xác!" : "Đọc kỹ câu hỏi và chọn đáp án đúng."}</p>
          <div class="exam-questions">
            ${items.map((q, i) => {
              const val = state.ansR[q.id] || "";
              const st = state.chkR[q.id] || "";
              const pText = q.prompt_vi || q.prompt;
              return `
                <div class="eq-item ${st === "correct" ? "eq-correct" : st === "wrong" ? "eq-wrong" : ""}">
                  ${q.sceneImage && window.SceneRenderer ? window.SceneRenderer.renderSceneImageBox(q.sceneImage, "") : ""}
                  <div class="eq-prompt">${pack.showLightHints ? highlightReading(formatNumberedPrompt(i, pText)) : escapeHtml(formatNumberedPrompt(i, pText))}</div>
                  <div class="q-clip-bar">
                    ${st === "correct" ? `<span class="inst-ok">✅ Đúng rồi!</span>` : st === "wrong" ? `<span class="inst-err">❌ Xem lại nhé!</span>` : ""}
                  </div>
                  ${q.kind === "tickcross"
                    ? `<div class="eq-toggle-row"><button type="button" class="eq-choice-btn d4-r-opt ${val === "tick" ? "selected" : ""}" data-qid="${q.id}" data-val="tick">✓ Đúng (Tick)</button><button type="button" class="eq-choice-btn d4-r-opt ${val === "cross" ? "selected" : ""}" data-qid="${q.id}" data-val="cross">✗ Sai (Cross)</button></div>`
                    : q.kind === "yesno"
                      ? `<div class="eq-toggle-row"><button type="button" class="eq-choice-btn d4-r-opt ${val === "yes" ? "selected" : ""}" data-qid="${q.id}" data-val="yes">YES</button><button type="button" class="eq-choice-btn d4-r-opt ${val === "no" ? "selected" : ""}" data-qid="${q.id}" data-val="no">NO</button></div>`
                      : `<div class="options-grid">${(q.options || []).map((o, oi) => `<button type="button" class="eq-choice-btn d4-r-opt ${val === o ? "selected" : ""}" data-qid="${q.id}" data-val="${escapeAttr(o)}">${String.fromCharCode(65 + oi)}. ${escapeHtml(o)}</button>`).join("")}</div>`
                  }
                  ${pack.showLightHints && q.hintVi ? `<div class="rw-inline-hint">💡 ${escapeHtml(q.hintVi)}</div>` : ""}
                </div>`;
            }).join("")}
          </div>
          <div class="exam-footer-actions">
            <button type="button" class="btn btn-primary btn-lg" id="d4-next-W">Tiếp sang Phần 3: ✍️ Writing →</button>
          </div>
        </div>
      `);

      rootEl.querySelectorAll(".d4-r-opt").forEach(b => {
        b.onclick = () => {
          const q = items.find(x => x.id === b.dataset.qid);
          state.ansR[q.id] = b.dataset.val;
          state.chkR[q.id] = checkVal(q, b.dataset.val);
          save();
          renderReading();
        };
      });
      rootEl.querySelector("#d4-next-W").onclick = () => {
        items.forEach(q => {
          const ok = checkVal(q, state.ansR[q.id]) === "correct";
          recordWrongIfNeeded(q, ok);
          if (!ok) state.wrongItems.push(`Reading: ${(q.prompt_vi || q.prompt).slice(0, 40)} → ${q.answer}`);
        });
        renderWriting();
      };
    }

    // ==================== 3. WRITING ====================
    function renderWriting() {
      state.stage = "W";
      save();
      const items = pack.writingItems;
      renderFrame(`
        <div class="card">
          <h3>✍️ Phần 3 – Writing (${items.length} câu • Spelling & Trả lời ngắn)</h3>
          <div class="exam-questions">
            ${items.map((q, i) => {
              const val = state.ansW[q.id] || "";
              const st = state.chkW[q.id] || "";
              return `
                <div class="eq-item ${st === "correct" ? "eq-correct" : st === "wrong" ? "eq-wrong" : ""}">
                  ${q.sceneImage && window.SceneRenderer ? window.SceneRenderer.renderSceneImageBox(q.sceneImage, "") : ""}
                  <div class="eq-prompt">${escapeHtml(formatNumberedPrompt(i, q.prompt_vi))}</div>
                  <div class="q-clip-bar">
                    <button type="button" class="btn btn-outline btn-xs d4-w-play" data-en="${escapeAttr(q.audio_text_en)}">🔊 Nghe gợi ý (en-GB)</button>
                    ${q.scrambled ? `<span class="badge">Chữ gợi ý: ${q.scrambled.join(" - ")}</span>` : ""}
                    ${st === "correct" ? `<span class="inst-ok">✅ Đúng chính tả!</span>` : st === "wrong" ? `<span class="inst-err">❌ Kiểm tra lại chữ nhé!</span>` : ""}
                  </div>
                  <div class="input-answer-row">
                    <input type="text" class="text-input d4-w-inp" data-qid="${q.id}" value="${escapeAttr(val)}" placeholder="Gõ từ tiếng Anh..." autocomplete="off">
                    <button type="button" class="btn btn-outline btn-xs d4-w-chk" data-qid="${q.id}">✓ Kiểm tra</button>
                  </div>
                </div>`;
            }).join("")}
          </div>
          <div class="exam-footer-actions">
            <button type="button" class="btn btn-primary btn-lg" id="d4-next-S">Tiếp sang Phần 4: 🎤 Speaking →</button>
          </div>
        </div>
      `);

      rootEl.querySelectorAll(".d4-w-play").forEach(b => (b.onclick = () => window.SpeechService.speak(b.dataset.en, state.rate)));
      rootEl.querySelectorAll(".d4-w-inp").forEach(inp => (inp.oninput = () => { state.ansW[inp.dataset.qid] = inp.value; save(); }));
      rootEl.querySelectorAll(".d4-w-chk").forEach(b => {
        b.onclick = () => {
          const q = items.find(x => x.id === b.dataset.qid);
          state.chkW[q.id] = checkVal(q, state.ansW[q.id]);
          save();
          renderWriting();
        };
      });
      rootEl.querySelector("#d4-next-S").onclick = () => {
        items.forEach(q => {
          const ok = checkVal(q, state.ansW[q.id]) === "correct";
          recordWrongIfNeeded(q, ok);
          if (!ok) state.wrongItems.push(`Writing: ${q.answer}`);
        });
        renderSpeaking();
      };
    }

    // ==================== 4. SPEAKING (MediaRecorder + Fallback) ====================
    function renderSpeaking() {
      state.stage = "S";
      save();
      const items = pack.speakingItems;
      renderFrame(`
        <div class="card">
          <h3>🎤 Phần 4 – Speaking (2 câu hỏi ngắn chuẩn Starters)</h3>
          <p class="muted">Nghe câu hỏi giọng Anh-Anh, bấm <b>🎙 Ghi âm trả lời</b> để nghe lại giọng mình (hoặc bấm <b>✅ Con đã nói to rồi</b> nếu không dùng mic).</p>
          ${pack.plan.speakScene && window.SceneRenderer ? window.SceneRenderer.renderSceneImageBox(pack.plan.speakScene, "") : ""}
          <div class="speaking-prompts">
            ${items.map((sp, i) => {
              const done = !!state.spDone[sp.id];
              const recUrl = state.spRecs[sp.id] || "";
              return `
                <div class="speaking-item ${done ? "eq-correct" : ""}">
                  <div class="sp-question"><b>Câu ${i + 1}:</b> ${escapeHtml(sp.questionEn)}</div>
                  <div class="btn-row">
                    <button type="button" class="btn btn-primary btn-sm d4-sp-play" data-en="${escapeAttr(sp.audio_text_en)}">▶ Nghe câu hỏi mẫu (en-GB)</button>
                    <button type="button" class="btn btn-outline btn-sm d4-sp-hint">💡 Gợi ý câu trả lời mẫu</button>
                    <button type="button" class="btn btn-danger btn-sm d4-sp-rec" data-sid="${sp.id}">🎙 Ghi âm trả lời</button>
                    <button type="button" class="btn ${done ? "btn-success" : "btn-outline"} btn-sm d4-sp-done" data-sid="${sp.id}">${done ? "✅ Đã nói xong" : "Con đã nói to rồi"}</button>
                  </div>
                  <div class="sp-sample hidden">💡 <b>Gợi ý:</b> ${escapeHtml(sp.hintVi)}<br>✅ <b>Câu mẫu:</b> <i>${escapeHtml(sp.sampleAnswer)}</i></div>
                  <div class="sp-audio-playback" id="d4-pb-${sp.id}">${recUrl ? `<div class="rec-ready">🎧 Giọng nói của con:</div><audio controls src="${recUrl}"></audio>` : ""}</div>
                </div>`;
            }).join("")}
          </div>
          <div class="exam-footer-actions">
            <button type="button" class="btn btn-success btn-lg" id="d4-finish-s">
              ${pack.hasFullTest ? "🏅 Nộp Combo & Sang Đề Full (mode=exam) →" : "🏅 Nộp bài & Nhận điểm thi đua"}
            </button>
          </div>
        </div>
      `);

      // Tự động đọc câu hỏi Speaking đầu tiên
      if (items[0]) setTimeout(() => window.SpeechService.speak(items[0].audio_text_en, 0.9), 250);

      rootEl.querySelectorAll(".d4-sp-play").forEach(b => (b.onclick = () => window.SpeechService.speak(b.dataset.en, 0.9)));
      rootEl.querySelectorAll(".d4-sp-hint").forEach(b => (b.onclick = () => b.closest(".speaking-item").querySelector(".sp-sample")?.classList.toggle("hidden")));
      rootEl.querySelectorAll(".d4-sp-done").forEach(b => {
        b.onclick = () => { state.spDone[b.dataset.sid] = true; save(); renderSpeaking(); };
      });

      let recSid = null;
      rootEl.querySelectorAll(".d4-sp-rec").forEach(btn => {
        btn.onclick = async () => {
          const sid = btn.dataset.sid;
          if (recSid === sid) {
            window.SpeechService.stopRecording();
            btn.textContent = "🎙 Ghi âm lại";
            btn.classList.remove("recording-pulse");
            recSid = null;
            return;
          }
          if (recSid) window.SpeechService.stopRecording();
          const ok = await window.SpeechService.startRecording(
            url => {
              state.spRecs[sid] = url;
              state.spDone[sid] = true;
              save();
              renderSpeaking();
            },
            err => alert(err + "\nCon vẫn có thể bấm nút 'Con đã nói to rồi' để hoàn thành nhé!")
          );
          if (ok) {
            recSid = sid;
            btn.textContent = "⏹ Dừng ghi âm";
            btn.classList.add("recording-pulse");
          }
        };
      });

      rootEl.querySelector("#d4-finish-s").onclick = () => {
        window.SpeechService.stopAllAudio();
        renderResult();
      };
    }

    // ==================== 5. ĐỀ FULL 4 KỸ NĂNG (mode=exam) ====================
    function renderExamBonus() {
      const fullId = (pack.fullTest && pack.fullTest.id) || pack.plan.fullTestId || pack.plan.mockRef || "SUCCEED_T1";
      window.MockExam.renderLobby(rootEl, null, fullId, "L", "exam");
    }

    // ==================== KẾT QUẢ & NỘP BÀI ====================
    async function renderResult() {
      state.stage = "DONE";
      window.StorageService.clearDayProgress(dayKey);

      const lList = pack.listening.type === "gated_succeed" ? pack.listening.succeedPart.questions : pack.listening.items;
      const lOk = lList.filter(q => checkVal(q, state.ansL[q.id]) === "correct").length;
      const rOk = pack.readingItems.filter(q => checkVal(q, state.ansR[q.id]) === "correct").length;
      const wOk = pack.writingItems.filter(q => checkVal(q, state.ansW[q.id]) === "correct").length;
      const sOk = pack.speakingItems.filter(sp => !!state.spDone[sp.id]).length;
      const bOk = pack.examBonus.filter(q => checkVal(q, state.ansB[q.id]) === "correct").length;

      const totalQ = lList.length + pack.readingItems.length + pack.writingItems.length + pack.speakingItems.length + pack.examBonus.length;
      const totalOk = lOk + rOk + wOk + sOk + bOk;
      const pct = Math.round((totalOk / Math.max(1, totalQ)) * 100);
      const baseStars = pct >= 90 ? 5 : pct >= 75 ? 4 : pct >= 60 ? 3 : pct >= 40 ? 2 : 1;
      const bonusStars = pack.isExamPrep ? 2 : 0;
      const totalStars = baseStars + bonusStars;

      const streak = window.StorageService.recordDailyChallengeDone();
      const racePts = window.LeaderboardService ? window.LeaderboardService.pctToRacePoints(pct) : (pct >= 90 ? 10 : pct >= 70 ? 5 : pct >= 50 ? 0 : -3);
      const raceBadgeHtml = window.LeaderboardService
        ? window.LeaderboardService.formatPointBadge(racePts, true)
        : `<span>${racePts >= 0 ? "+" + racePts : racePts} điểm</span>`;

      await window.StorageService.saveResult({
        Ma_Lop: student.Ma_Lop,
        Ma_HS: student.Ma_HS || "",
        Ten_HS: student.Ten_HS,
        Loai: "BTVN",
        Ten_Bai_Hoac_De: `Buổi ${pack.plan.day} (4 kỹ năng) – ${pack.plan.title}`,
        Diem_L: `${lOk}/${lList.length}`,
        Diem_RW: `${rOk + wOk}/${pack.readingItems.length + pack.writingItems.length}`,
        Diem_S: `${sOk}/${pack.speakingItems.length}`,
        Tong_Khien_Sao: totalStars,
        Phan_Tram: pct,
        Cac_Cau_Sai: state.wrongItems.slice(0, 12).join("; ")
      });

      renderFrame(`
        <div class="card center-box">
          <div class="big-emoji">${pct >= 80 ? "🏆" : "🌟"}</div>
          <h2>Hoàn thành Buổi ${pack.plan.day}/36 (Combo 4 kỹ năng)!</h2>
          <div class="score-big">${totalOk} / ${totalQ} câu (${pct}%)</div>
          <div class="star-strip" style="display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;">
            <span>Điểm thi đua BXH (${pack.isExamPrep ? "Nhóm Thi" : "Nhóm Không Thi"}):</span>
            ${raceBadgeHtml}
          </div>
          <div class="streak-pill" style="display:inline-block;margin-bottom:14px;">🔥 Chuỗi học liên tiếp: ${streak.count} ngày</div>

          <div class="skill-pills" style="justify-content:center;margin-bottom:14px;">
            <span>🎧 Listening: <b>${lOk}/${lList.length}</b></span>
            <span>📖 Reading: <b>${rOk}/${pack.readingItems.length}</b></span>
            <span>✍️ Writing: <b>${wOk}/${pack.writingItems.length}</b></span>
            <span>🎤 Speaking: <b>${sOk}/${pack.speakingItems.length}</b></span>
          </div>

          ${pack.hasFullTest ? `
            <div class="hw-box" style="max-width:560px;margin:14px auto;text-align:left;border:2px solid #f59e0b;background:#fffbeb;">
              <b>🎯 Phần Đề Full 4 kỹ năng (<code>mode=exam</code>) của Buổi ${pack.plan.day}:</b>
              <p class="muted" style="margin:4px 0 10px;">${pack.isExamPrep ? "Học viên Nhóm Thi tự động được giao thêm 1 Đề Full ở mỗi buổi." : "Buổi chia hết cho 3 (chu kỳ 3 buổi) có kèm 1 Đề Full cho Nhóm Không Thi."} Lưu ý: Đề <code>mode=exam</code> tính điểm BXH theo <b>lần nộp đầu tiên</b>!</p>
              <button type="button" class="btn btn-primary btn-lg" id="d4-open-full-exam">🚀 Làm Đề Full 4 kỹ năng (mode=exam)</button>
            </div>
          ` : ""}

          <div class="btn-row" style="justify-content:center;margin-top:12px;">
            ${pct < 80 ? `<button type="button" class="btn btn-primary" id="d4-retry">🚀 Làm lại để đạt điểm cao hơn</button>` : ""}
            <button type="button" class="btn btn-outline" id="d4-home">🏠 Về trang chủ</button>
          </div>
        </div>
      `);

      if (rootEl.querySelector("#d4-open-full-exam")) {
        rootEl.querySelector("#d4-open-full-exam").onclick = () => {
          const fullId = pack.plan.fullTestId || pack.plan.mockRef || "SUCCEED_T1";
          window.MockExam.renderLobby(rootEl, null, fullId, "L", "exam");
        };
      }
      if (rootEl.querySelector("#d4-retry")) {
        rootEl.querySelector("#d4-retry").onclick = () => launch(rootEl, opts);
      }
      rootEl.querySelector("#d4-home").onclick = () => opts.onExit && opts.onExit();
    }

    if (state.stage === "R") renderReading();
    else if (state.stage === "W") renderWriting();
    else if (state.stage === "S") renderSpeaking();
    else if (state.stage === "BONUS") renderExamBonus();
    else renderListening();
  }

  return { buildFourSkillPack, launch };
})();
