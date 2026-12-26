/**
 * Giao diện tối giản "1 ĐƯỜNG THẲNG" cho link ?day=X và ?review=1&hs=...
 * - Ẩn toàn bộ menu thừa (Lộ trình, Từ vựng, Phòng thi ảo, Giáo viên...) -> chỉ giữ Tên bé + Thanh tiến độ + [Thoát]
 * - Tự động cá nhân hóa gói câu hỏi theo Trinh_Do (Yeu / Trung_Binh / Kha) và Dang_Ky_Thi (CO / KHONG)
 * - Tự động chèn ~30% (2-3 câu) từ Hộp từ/câu hay quên; lưu tạm tiến độ localStorage ([Làm tiếp] / [Làm lại từ đầu])
 * - Nút [Làm lại để đạt điểm cao hơn] khi < 80% & [Luyện lại ngay các câu vừa sai]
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

  function highlightReading(text) {
    const kwRegex = /\b(a|an|two|three|four|five|in|on|under|next to|behind|in front of|between|is|are|swimming|reading|wearing|playing|eating|what colour|how many|where|who|yes|no|red|blue|yellow|green|pink)\b/gi;
    return escapeHtml(text).replace(kwRegex, m => `<mark class="rw-kw-hl">${m}</mark>`);
  }

  /**
   * Tạo gói câu hỏi cá nhân hóa theo Trinh_Do + Dang_Ky_Thi cho Ngày X
   */
  function buildPersonalizedDayPack(dayNum, student) {
    const plan = (window.DAILY_PLAN_30 || []).find(d => d.day === dayNum) || window.DAILY_PLAN_30[0];
    const level = (student && student.Trinh_Do) || "Trung_Binh";
    const isExamPrep = String((student && student.Dang_Ky_Thi) || "KHONG").toUpperCase() === "CO";

    const baseTarget = level === "Yeu" ? 7 : level === "Kha" ? 11 : 9;
    const defaultRate = level === "Yeu" ? 0.75 : level === "Kha" ? 1.0 : 0.85;
    const showHints = level !== "Kha";

    const questions = [];

    // 1. Tự động chèn ~30% (2–3 câu) từ Hộp từ/câu hay quên của riêng học sinh
    const mistakeCount = level === "Yeu" ? 3 : 2;
    const mistakeQs = window.StudyEngine.buildMistakeReviewQuestions().slice(0, mistakeCount);
    mistakeQs.forEach(q => {
      q.isMistakeItem = true;
      q.stepMode = level === "Yeu" ? 1 : 2;
      q.defaultRate = defaultRate;
      questions.push(q);
    });

    // 2. Câu hỏi từ chủ đề & 4 điểm ngữ pháp cốt lõi của Ngày X
    const remaining = Math.max(4, baseTarget - questions.length);
    const allPool = window.StudyEngine.getAllVocabFlat();
    const topicWords = shuffle(window.StudyEngine.getWordsForTopics(plan.topics));

    // Luôn lấy 2 câu ngữ pháp cốt lõi của ngày đó
    const grammarQs = window.StudyEngine.generateGrammarExercise(plan.grammar).slice(0, 2);
    grammarQs.forEach(gq => {
      gq.stepMode = level === "Yeu" ? 1 : 2;
      gq.defaultRate = defaultRate;
      questions.push(gq);
    });

    // Luôn chèn 1 câu đánh vần Names (đọc cả tên -> nghỉ 0.6s -> đánh vần)
    const nm = shuffle(window.VOCAB_TOPICS.names.words)[0];
    if (nm) {
      questions.push({
        id: `DAY${dayNum}_NAME_${nm.word.toLowerCase()}`,
        tag: "🎧 Nghe đánh vần Names",
        kind: "ear_spell",
        word: nm.word,
        vi: nm.vi,
        topicId: "names",
        prompt_vi: "Nghe tên riêng & đánh vần từng chữ cái, sau đó gõ đúng tên:",
        audio_text_en: nm.word,
        answer: nm.word,
        stepMode: level === "Yeu" ? 1 : 2,
        defaultRate
      });
    }

    // Bổ sung từ vựng / Luyện tai / Spelling / Reading từ kho chủ đề ngày X
    const vocabSlots = Math.max(1, baseTarget - questions.length);
    topicWords.slice(0, vocabSlots).forEach((w, idx) => {
      const distractors = shuffle(allPool.filter(x => x.word !== w.word && x.vi !== w.vi)).slice(0, 3);
      const kindCycle = level === "Yeu" ? ["quiz", "ear_phrase"] : ["quiz", "ear_phrase", "spelling"];
      const kind = kindCycle[idx % kindCycle.length];

      if (kind === "quiz") {
        questions.push({
          id: `DAY${dayNum}_Q_${w.word}`,
          tag: `📚 Từ vựng • ${w.topicName}`,
          kind: "quiz",
          word: w.word,
          vi: w.vi,
          topicId: w.topicId,
          prompt_vi: `Chọn nghĩa tiếng Việt đúng của từ "${w.word}" (${w.pos || "n"}):`,
          audio_text_en: w.word,
          options: shuffle([w.vi, ...distractors.map(d => d.vi)]),
          answer: w.vi,
          stepMode: level === "Yeu" ? 1 : 2,
          defaultRate
        });
      } else if (kind === "ear_phrase") {
        const phrase = `Look at the ${w.word}.`;
        questions.push({
          id: `DAY${dayNum}_EAR_${w.word}`,
          tag: `🎧 Luyện tai • ${w.topicName}`,
          kind: "ear_phrase",
          word: w.word,
          vi: w.vi,
          topicId: w.topicId,
          prompt_vi: "Bấm loa nghe câu tiếng Anh và chọn từ khóa con nghe được:",
          audio_text_en: phrase,
          script: `Look at the **${w.word}**.`,
          options: shuffle([w.word, ...distractors.map(d => d.word)]),
          answer: w.word,
          stepMode: level === "Yeu" ? 1 : 2,
          defaultRate
        });
      } else {
        questions.push({
          id: `DAY${dayNum}_SP_${w.word}`,
          tag: `🔤 Spelling • ${w.topicName}`,
          kind: "spelling",
          word: w.word,
          vi: w.vi,
          topicId: w.topicId,
          prompt_vi: `Sắp xếp chữ cái thành từ tiếng Anh có nghĩa: "${w.vi}"`,
          audio_text_en: w.word,
          scrambled: shuffle(w.word.replace(/\s+/g, "").toLowerCase().split("")),
          answer: w.word,
          stepMode: 2,
          defaultRate
        });
      }
    });

    // 3. Nếu học sinh ĐĂNG KÝ THI (Dang_Ky_Thi = CO): cộng thêm Phần Luyện Thi Chuyên Sâu (+5 câu Bước 3 chuẩn 1x, tối đa 2 lần nghe, ẩn gợi ý TV)
    if (isExamPrep) {
      const mockTests = window.MockExam.getAvailableTests();
      const targetMock = mockTests.find(t => t.id === plan.mockRef) || mockTests[0];
      if (targetMock && targetMock.listening && targetMock.listening.parts[2]) {
        const p3 = targetMock.listening.parts[2]; // Part 3 A/B/C chuẩn thi thật
        (p3.questions || []).slice(0, 5).forEach((mq, i) => {
          questions.push({
            id: `EXAM_PREP_D${dayNum}_${i + 1}`,
            tag: "⭐ Luyện thi chuyên sâu (Bước 3 • 1x)",
            kind: "exam_listening",
            isExamPrep: true,
            maxPlays: 2,
            stepMode: 3, // Ẩn gợi ý tiếng Việt ở Bước 3
            defaultRate: 1.0,
            word: mq.answer,
            topicId: "exam_listening",
            prompt_vi: mq.prompt.replace(/\*\*/g, ""),
            audio_text_en: (mq.script || mq.prompt).replace(/\*\*/g, ""),
            options: mq.options || ["A", "B", "C"],
            answer: mq.answer
          });
        });
      }
    }

    return { plan, level, isExamPrep, showHints, questions };
  }

  /**
   * Khởi chạy màn hình 1 đường thẳng (?day=X hoặc ?review=1)
   */
  function launch(rootEl, opts) {
    // opts: { mode: "day" | "review", dayNum, student, onExit }
    const student = opts.student;
    const isReview = opts.mode === "review";
    const dayKey = isReview ? `REVIEW_${student.Ma_HS}` : `DAY_${opts.dayNum}`;
    const saved = window.StorageService.getDayProgress(dayKey);

    let pack;
    if (isReview) {
      const mqs = window.StudyEngine.buildMistakeReviewQuestions();
      pack = {
        plan: { day: 0, title: `Ôn bù riêng cho ${student.Ten_HS}` },
        level: student.Trinh_Do || "Trung_Binh",
        isExamPrep: false,
        showHints: true,
        questions: mqs.length ? mqs : window.StudyEngine.generateDailyChallenge()
      };
    } else {
      pack = buildPersonalizedDayPack(opts.dayNum, student);
    }

    // Nếu có bài đang làm dở trong localStorage -> hỏi Làm tiếp hay Làm lại từ đầu
    if (saved && saved.questions && saved.idx < saved.questions.length) {
      rootEl.innerHTML = `
        <div class="straight-shell">
          <div class="straight-topbar">
            <div><b>🧒 ${escapeHtml(student.Ten_HS)}</b> ${pack.isExamPrep ? `<span class="badge badge-gold">Chế độ Luyện thi ⭐</span>` : ""}</div>
            <button type="button" class="btn btn-outline btn-xs" id="sr-exit">Thoát</button>
          </div>
          <div class="card center-box" style="max-width:520px;margin:28px auto;">
            <div class="big-emoji">📌</div>
            <h3>Con đang làm dở bài ${isReview ? "Ôn bù riêng" : `Ngày ${opts.dayNum}`}!</h3>
            <p class="muted">Đã làm <b>${saved.idx} / ${saved.questions.length}</b> câu. Con muốn làm tiếp hay làm lại từ đầu?</p>
            <div class="btn-row" style="justify-content:center;">
              <button type="button" class="btn btn-primary" id="sr-resume">▶ Làm tiếp câu ${saved.idx + 1}</button>
              <button type="button" class="btn btn-outline" id="sr-restart">🔄 Làm lại từ đầu</button>
            </div>
          </div>
        </div>
      `;
      rootEl.querySelector("#sr-exit").onclick = () => opts.onExit && opts.onExit();
      rootEl.querySelector("#sr-resume").onclick = () => runLinearQuiz(rootEl, dayKey, pack, saved, student, opts);
      rootEl.querySelector("#sr-restart").onclick = () => {
        window.StorageService.clearDayProgress(dayKey);
        runLinearQuiz(rootEl, dayKey, pack, null, student, opts);
      };
      return;
    }

    runLinearQuiz(rootEl, dayKey, pack, null, student, opts);
  }

  function runLinearQuiz(rootEl, dayKey, pack, resumeState, student, opts) {
    const questions = (resumeState && resumeState.questions) || pack.questions;
    let idx = (resumeState && resumeState.idx) || 0;
    let score = (resumeState && resumeState.score) || 0;
    const wrongObjs = (resumeState && resumeState.wrongObjs) || [];
    const playCounts = {};

    function draw() {
      if (idx >= questions.length) {
        window.StorageService.clearDayProgress(dayKey);
        renderResultScreen();
        return;
      }

      const q = questions[idx];
      const pct = Math.round((idx / questions.length) * 100);
      const isStep3 = q.stepMode === 3;
      const showHints = !isStep3 && pack.showHints;
      let speed = q.defaultRate || 0.85;

      const audioText = q.audio_text_en || q.speechText || q.word || "";
      const promptText = q.prompt_vi || q.prompt || "";

      let controlsHtml = "";
      if (q.kind === "ear_spell") {
        controlsHtml = `
          <div class="q-audio-bar">
            <button type="button" class="btn btn-primary btn-sm" id="lq-play">🔊 Nghe tên & đánh vần</button>
            <button type="button" class="btn btn-outline btn-sm" id="lq-spell-only">🔤 Nghe lại phần đánh vần</button>
            <button type="button" class="btn btn-outline btn-xs" id="lq-loop-toggle">⏸ Tạm dừng lặp</button>
          </div>
        `;
      } else if (audioText) {
        controlsHtml = `
          <div class="q-audio-bar">
            <button type="button" class="btn btn-primary btn-sm" id="lq-play">▶ Nghe câu ${idx + 1}</button>
            ${!isStep3 ? `<button type="button" class="btn btn-outline btn-xs" id="lq-speed">${speed <= 0.8 ? "0.75x" : "1x"}</button>` : `<span class="badge">Thi thật 1x (tối đa 2 lượt)</span>`}
            ${!isStep3 ? `<button type="button" class="btn btn-outline btn-xs" id="lq-loop-toggle">⏸ Tạm dừng lặp</button>` : ""}
            ${!isStep3 && q.script ? `<button type="button" class="btn btn-outline btn-xs" id="lq-script-btn">👁 Hiện chữ</button>` : ""}
          </div>
          ${!isStep3 && q.script ? `<div id="lq-script-box" class="q-script-box hidden">${q.script.replace(/\*\*(.+?)\*\*/g, "<strong class='kw-bold'>$1</strong>")}</div>` : ""}
        `;
      }

      let bodyHtml = "";
      if (q.kind === "quiz" || q.kind === "ear_phrase" || q.kind === "exam_listening") {
        bodyHtml = `
          <div class="options-grid">
            ${(q.options || []).map((opt, i) => {
              const val = q.kind === "exam_listening" ? ["A", "B", "C", "D"][i] : opt;
              return `<button type="button" class="opt-btn" data-val="${escapeHtml(val)}">${q.kind === "exam_listening" ? escapeHtml(opt) : `${String.fromCharCode(65 + i)}. ${escapeHtml(opt)}`}</button>`;
            }).join("")}
          </div>`;
      } else if (q.kind === "ear_spell" || q.kind === "ear_number") {
        bodyHtml = `
          <div class="input-answer-row">
            <input type="text" id="lq-input" class="text-input" placeholder="Gõ đáp án..." autocomplete="off">
            <button type="button" class="btn btn-primary" id="lq-submit">Kiểm tra</button>
          </div>`;
      } else if (q.kind === "spelling") {
        const tiles = q.scrambled || shuffle(String(q.word || "").replace(/\s+/g, "").toLowerCase().split(""));
        bodyHtml = `
          <div class="spelling-box">
            <div class="spelling-target" id="sp-target"><span class="muted">Bấm các chữ cái bên dưới...</span></div>
            <div class="spelling-tiles">
              ${tiles.map((ch, i) => `<button type="button" class="tile-btn" data-idx="${i}" data-ch="${ch}">${ch}</button>`).join("")}
            </div>
            <div class="btn-row" style="margin-top:12px;">
              <button type="button" class="btn btn-outline btn-sm" id="sp-clear">⌫ Xóa</button>
              <button type="button" class="btn btn-primary btn-sm" id="sp-check">✅ Kiểm tra</button>
            </div>
          </div>`;
      }

      rootEl.innerHTML = `
        <div class="straight-shell">
          <div class="straight-topbar">
            <div class="straight-user">
              <b>🧒 ${escapeHtml(student.Ten_HS)}</b>
              ${pack.isExamPrep ? `<span class="badge badge-gold">Chế độ Luyện thi ⭐</span>` : ""}
              <span class="muted">• ${opts.mode === "review" ? "Ôn bù riêng" : `Ngày ${opts.dayNum}`}</span>
            </div>
            <button type="button" class="btn btn-outline btn-xs" id="sr-exit">Thoát</button>
          </div>

          <div class="straight-progress-wrap">
            <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
            <div class="muted" style="text-align:right;font-size:0.82rem;">Câu ${idx + 1} / ${questions.length}</div>
          </div>

          <div class="card question-card">
            <div style="margin-bottom:8px;"><span class="badge ${q.isExamPrep ? "badge-gold" : ""}">${escapeHtml(q.tag || "Bài tập")}</span></div>
            ${controlsHtml}
            <div class="q-prompt">${showHints ? highlightReading(promptText) : escapeHtml(promptText)}</div>
            ${bodyHtml}
            <div id="lq-fb" class="q-feedback"></div>
          </div>
        </div>
      `;

      rootEl.querySelector("#sr-exit").onclick = () => {
        window.SpeechService.stopAllAudio();
        window.StorageService.saveDayProgress(dayKey, { questions, idx, score, wrongObjs });
        if (opts.onExit) opts.onExit();
      };

      const playBtn = rootEl.querySelector("#lq-play");
      const loopBtn = rootEl.querySelector("#lq-loop-toggle");
      const loopMode = q.kind === "ear_spell" ? "spell" : "normal";

      const startDayLoop = () => {
        if (!audioText) return;
        if (isStep3) {
          playCounts[q.id] = (playCounts[q.id] || 0) + 1;
          if (playCounts[q.id] > 2) {
            alert("Chế độ Luyện thi Bước 3 chỉ nghe tối đa 2 lần nhé!");
            return;
          }
          window.SpeechService.speak(audioText, 1.0);
          return;
        }
        window.SpeechService.startAutoLoop(audioText, { mode: loopMode, rate: speed, pauseMs: 2500 });
        if (loopBtn) loopBtn.textContent = "⏸ Tạm dừng lặp";
      };

      if (playBtn) playBtn.onclick = startDayLoop;
      const spellOnlyBtn = rootEl.querySelector("#lq-spell-only");
      if (spellOnlyBtn) {
        spellOnlyBtn.onclick = () => {
          window.SpeechService.stopLoop();
          if (loopBtn) loopBtn.textContent = "▶ Bật lặp";
          window.SpeechService.spellLettersOnly(audioText, 0.78);
        };
      }
      if (loopBtn) {
        loopBtn.onclick = () => {
          if (window.SpeechService.getLoopState()) {
            window.SpeechService.stopSpeech();
            loopBtn.textContent = "▶ Bật lặp";
          } else {
            startDayLoop();
          }
        };
      }
      const speedBtn = rootEl.querySelector("#lq-speed");
      if (speedBtn) {
        speedBtn.onclick = () => {
          speed = speed <= 0.8 ? 1.0 : 0.75;
          speedBtn.textContent = speed <= 0.8 ? "0.75x" : "1x";
          startDayLoop();
        };
      }
      const scriptBtn = rootEl.querySelector("#lq-script-btn");
      if (scriptBtn) {
        scriptBtn.onclick = () => rootEl.querySelector("#lq-script-box")?.classList.toggle("hidden");
      }

      // Tự động phát & lặp liên tục (trừ Bước 3 thi thật chỉ tự phát 1 lần)
      if (audioText) {
        setTimeout(() => {
          if (isStep3) {
            playCounts[q.id] = 1;
            window.SpeechService.speak(audioText, 1.0);
          } else {
            startDayLoop();
          }
        }, 220);
      }

      function handleAnswer(userVal) {
        window.SpeechService.stopSpeech();
        if (loopBtn) loopBtn.textContent = "▶ Nghe lại";
        const norm = s => String(s || "").trim().toLowerCase().replace(/\s+/g, "");
        const accepted = [q.answer, ...(q.altAnswers || [])].map(norm);
        const ok = accepted.includes(norm(userVal));
        const fb = rootEl.querySelector("#lq-fb");

        if (ok) {
          score++;
          if (q.isMistakeItem && q.mistakeId) {
            const r = window.StorageService.recordMistakeReview(q.mistakeId, true);
            fb.innerHTML = r.graduated
              ? `<div class="fb-ok">🎉 Chính xác! Đúng 2 ngày liên tiếp → Đã gỡ khỏi Hộp từ hay quên!</div>`
              : `<div class="fb-ok">✅ Chính xác! (Ôn đúng ${r.streak}/2 ngày khác nhau liên tiếp)</div>`;
          } else {
            fb.innerHTML = `<div class="fb-ok">✅ Đúng rồi!</div>`;
          }
        } else {
          wrongObjs.push(q);
          if (q.isMistakeItem && q.mistakeId) {
            window.StorageService.recordMistakeReview(q.mistakeId, false);
          } else {
            window.StorageService.addMistake({
              id: `W_${String(q.word || q.id).toLowerCase()}`,
              word: q.word || q.answer,
              vi: q.vi || promptText,
              pos: q.pos || q.kind,
              topicId: q.topicId || "general"
            });
          }
          fb.innerHTML = `<div class="fb-err">❌ Nghe/xem lại nhé! Đáp án đúng: <b>${escapeHtml(q.answer)}</b></div>`;
        }

        const isLast = idx === questions.length - 1;
        fb.innerHTML += `<button type="button" class="btn btn-primary btn-sm" id="lq-next" style="margin-top:10px;">${isLast ? "✅ Nộp bài & Xem kết quả" : "Câu tiếp theo →"}</button>`;
        rootEl.querySelectorAll(".opt-btn, #lq-submit, #sp-check").forEach(b => (b.disabled = true));

        rootEl.querySelector("#lq-next").onclick = () => {
          idx++;
          window.StorageService.saveDayProgress(dayKey, { questions, idx, score, wrongObjs });
          draw();
        };
      }

      if (q.kind === "quiz" || q.kind === "ear_phrase" || q.kind === "exam_listening") {
        rootEl.querySelectorAll(".opt-btn").forEach(btn => {
          btn.onclick = () => { btn.classList.add("selected"); handleAnswer(btn.dataset.val); };
        });
      } else if (q.kind === "ear_spell" || q.kind === "ear_number") {
        const inp = rootEl.querySelector("#lq-input");
        rootEl.querySelector("#lq-submit").onclick = () => handleAnswer(inp.value);
        inp.addEventListener("keydown", e => { if (e.key === "Enter") handleAnswer(inp.value); });
        inp.focus();
      } else if (q.kind === "spelling") {
        const built = [];
        const targetEl = rootEl.querySelector("#sp-target");
        rootEl.querySelectorAll(".tile-btn").forEach(tb => {
          tb.onclick = () => {
            if (tb.disabled) return;
            tb.disabled = true;
            tb.classList.add("used");
            built.push({ ch: tb.dataset.ch, btn: tb });
            targetEl.innerHTML = built.map(b => `<span class="built-letter">${b.ch}</span>`).join("");
          };
        });
        rootEl.querySelector("#sp-clear").onclick = () => {
          built.forEach(b => { b.btn.disabled = false; b.btn.classList.remove("used"); });
          built.length = 0;
          targetEl.innerHTML = `<span class="muted">Bấm các chữ cái bên dưới...</span>`;
        };
        rootEl.querySelector("#sp-check").onclick = () => handleAnswer(built.map(b => b.ch).join(""));
      }
    }

    async function renderResultScreen() {
      const total = questions.length || 1;
      const pct = Math.round((score / total) * 100);
      const baseStars = pct >= 90 ? 5 : pct >= 75 ? 4 : pct >= 60 ? 3 : pct >= 40 ? 2 : 1;
      const bonusStars = pack.isExamPrep ? 2 : 0;
      const totalStars = baseStars + bonusStars;

      const streak = window.StorageService.recordDailyChallengeDone();
      const taskName = opts.mode === "review"
        ? `Ôn bù riêng (${new Date().toLocaleDateString("vi-VN")})`
        : `Lộ trình Ngày ${opts.dayNum} – ${pack.plan.title}`;

      await window.StorageService.saveResult({
        Ma_Lop: student.Ma_Lop,
        Ten_HS: student.Ten_HS,
        Loai: "BTVN",
        Ten_Bai_Hoac_De: taskName,
        Tong_Khien_Sao: totalStars,
        Phan_Tram: pct,
        Cac_Cau_Sai: wrongObjs.map(w => `${w.word || w.id} (${w.answer})`).join("; ")
      });

      rootEl.innerHTML = `
        <div class="straight-shell">
          <div class="straight-topbar">
            <b>🧒 ${escapeHtml(student.Ten_HS)}</b>
            <button type="button" class="btn btn-outline btn-xs" id="sr-exit">Về trang chính</button>
          </div>
          <div class="card center-box" style="max-width:560px;margin:20px auto;">
            <div class="big-emoji">${pct >= 80 ? "🏆" : "🌟"}</div>
            <h2>Hoàn thành ${opts.mode === "review" ? "Bài ôn bù riêng" : `Ngày ${opts.dayNum}`}!</h2>
            <div class="score-big">${score} / ${total} câu đúng (${pct}%)</div>
            <div class="star-strip">⭐ <b>+${totalStars} sao</b> ${bonusStars ? `(gồm +${bonusStars} sao thưởng Luyện thi ⭐)` : ""}</div>
            <div class="streak-pill" style="display:inline-block;margin-bottom:14px;">🔥 Chuỗi học liên tiếp: ${streak.count} ngày</div>

            ${wrongObjs.length > 0
              ? `<p class="muted">Con còn <b>${wrongObjs.length}</b> câu chưa đúng (đã lưu vào Hộp câu hay quên để tự động nhắc lại ngày mai).</p>`
              : `<p class="success-text">Xuất sắc! Con làm đúng toàn bộ các câu!</p>`}

            <div class="btn-row" style="justify-content:center;margin-top:16px;">
              ${wrongObjs.length > 0 ? `<button type="button" class="btn btn-danger" id="btn-retry-wrong">🔁 Luyện lại ngay ${wrongObjs.length} câu vừa sai</button>` : ""}
              ${pct < 80 ? `<button type="button" class="btn btn-primary" id="btn-retry-all">🚀 Làm lại để đạt điểm cao hơn</button>` : ""}
              <button type="button" class="btn btn-outline" id="btn-go-home">🏠 Về trang chủ</button>
            </div>
          </div>
        </div>
      `;

      const goHome = () => opts.onExit && opts.onExit();
      rootEl.querySelector("#sr-exit").onclick = goHome;
      rootEl.querySelector("#btn-go-home").onclick = goHome;

      const retryWrong = rootEl.querySelector("#btn-retry-wrong");
      if (retryWrong) {
        retryWrong.onclick = () => {
          runLinearQuiz(rootEl, `${dayKey}_WRONG`, { ...pack, questions: wrongObjs.slice() }, null, student, opts);
        };
      }
      const retryAll = rootEl.querySelector("#btn-retry-all");
      if (retryAll) {
        retryAll.onclick = () => {
          window.StorageService.clearDayProgress(dayKey);
          launch(rootEl, opts);
        };
      }
    }

    draw();
  }

  return { buildPersonalizedDayPack, launch };
})();
