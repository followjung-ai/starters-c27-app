/**
 * Engine Học & Ôn cuốn chiếu tự động (Spiral Review 70-30):
 * - Flashcard lật thẻ (en-GB 0.75x / 1x, Đã thuộc / Cần ôn lại)
 * - Quiz Từ vựng 4 đáp án
 * - Luyện tai nghe (Ear Training: nghe cụm từ ngắn + đánh vần Names & số)
 * - Sắp xếp chữ cái (Spelling)
 * - Hộp từ hay quên (chỉ gỡ khi đúng 2 lần liên tiếp)
 */
window.StudyEngine = (function () {
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getAllVocabFlat() {
    const all = [];
    Object.values(window.VOCAB_TOPICS).forEach(topic => {
      topic.words.forEach(w => {
        all.push({ ...w, topicId: topic.id, topicName: topic.name });
      });
    });
    return all;
  }

  function getWordsForTopics(topicIds) {
    const seen = new Set();
    const out = [];
    (topicIds || []).forEach(tid => {
      const t = window.VOCAB_TOPICS[tid];
      if (!t) return;
      t.words.forEach(w => {
        const key = w.word.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          out.push({ ...w, topicId: t.id, topicName: t.name });
        }
      });
    });
    return out;
  }

  function getWordsForSession(sessionNum) {
    const sess = window.ROADMAP_SESSIONS.find(s => s.session === sessionNum);
    if (!sess) return [];
    return getWordsForTopics(sess.topics);
  }

  function getPreviousSessionsWords(sessionNum) {
    const prevTopics = new Set();
    window.ROADMAP_SESSIONS.filter(s => s.session < sessionNum).forEach(s => {
      (s.topics || []).forEach(t => prevTopics.add(t));
    });
    return getWordsForTopics(Array.from(prevTopics));
  }

  /**
   * Tạo bộ câu hỏi Ôn cuốn chiếu 70-30 cho Buổi N:
   * - Buổi 1: 100% câu hỏi mới của Buổi 1
   * - Từ Buổi 2 trở đi: 70% mới của Buổi N + 30% ngẫu nhiên từ các buổi trước
   * - Chặng 1-2 (Buổi 1-16): luôn chèn rải rác 1-2 câu đánh vần Names / số
   * - Tự động gộp thêm bài tập từ Sheet "BAI_TAP" nếu có
   */
  function generateSpiralExercise(sessionNum, mode = "mixed", totalCount = 10) {
    const sess = window.ROADMAP_SESSIONS.find(s => s.session === sessionNum);
    const newPool = shuffle(getWordsForSession(sessionNum));
    const prevPool = shuffle(
      getPreviousSessionsWords(sessionNum).filter(
        w => !newPool.some(nw => nw.word.toLowerCase() === w.word.toLowerCase())
      )
    );
    const allPool = getAllVocabFlat();

    // Lấy câu từ Google Sheets BAI_TAP (nếu giáo viên có thêm riêng cho Buổi N)
    const remoteRows = (window.StorageService.getRemoteExercises() || []).filter(
      r => Number(r.Buoi) === Number(sessionNum)
    );

    const items = [];

    // 1. Chèn câu từ Sheet BAI_TAP nếu có
    remoteRows.slice(0, 3).forEach((r, idx) => {
      items.push({
        id: `SHEET_${sessionNum}_${idx}`,
        source: "sheet",
        tag: "Bài GV giao",
        kind: r.Loai_Bai === "sap_xep_chu" ? "spelling" : r.Loai_Bai === "nghe_danh_van" ? "ear_spell" : "quiz",
        speechText: r.Noi_Dung_Doc || r.Cau_Hoi,
        prompt: r.Cau_Hoi || r.Ten_Bai,
        options: [r.Dap_An_A, r.Dap_An_B, r.Dap_An_C].filter(Boolean),
        answer: r.Dap_An_Dung,
        vi: r.Goi_Y_TV || "",
        word: r.Dap_An_Dung
      });
    });

    const remainingSlots = Math.max(4, totalCount - items.length);
    const needNamesInStage12 = sess && sess.stage <= 2 && mode !== "quiz" ? 2 : (sess && sess.stage <= 2 ? 1 : 0);
    const vocabSlots = Math.max(2, remainingSlots - needNamesInStage12);

    const newCount = sessionNum <= 1 || prevPool.length === 0 ? vocabSlots : Math.round(vocabSlots * 0.7);
    const oldCount = vocabSlots - newCount;

    const pickedNew = newPool.slice(0, newCount).map(w => ({ ...w, isReview: false }));
    const pickedOld = prevPool.slice(0, oldCount).map(w => ({ ...w, isReview: true }));
    const combined = shuffle([...pickedNew, ...pickedOld]);

    combined.forEach((w, i) => {
      let qKind = mode;
      if (mode === "mixed") {
        const cycle = ["quiz", "ear_phrase", "spelling"];
        qKind = cycle[i % cycle.length];
      }
      items.push(buildQuestionFromWord(w, qKind, allPool));
    });

    // Luôn chèn 2 câu từ 4 điểm ngữ pháp cốt lõi Starters (đã bỏ ngữ pháp thừa)
    const coreGrammarPool = getAllCoreGrammarQuestions(sess && sess.grammarId ? sess.grammarId : null);
    coreGrammarPool.slice(0, 2).forEach(gq => items.push(gq));

    // Luôn chèn 1-2 câu đánh vần Names / số ở Chặng 1-2
    for (let k = 0; k < needNamesInStage12; k++) {
      if (k % 2 === 0) {
        const nm = shuffle(window.VOCAB_TOPICS.names.words)[0];
        items.push({
          id: `NAME_${nm.word.toLowerCase()}`,
          source: "spiral_name",
          tag: "Đánh vần Names",
          kind: "ear_spell",
          word: nm.word,
          vi: nm.vi,
          pos: "n",
          topicId: "names",
          speechText: nm.word,
          prompt: "Nghe giám khảo đọc & đánh vần tên riêng, sau đó gõ đúng tên:",
          answer: nm.word
        });
      } else {
        const numObj = shuffle(window.STARTERS_NUMBERS)[0];
        items.push({
          id: `NUM_${numObj.num}`,
          source: "spiral_num",
          tag: "Nghe Số đếm",
          kind: "ear_number",
          word: numObj.num,
          vi: `${numObj.vi} (${numObj.word})`,
          pos: "num",
          topicId: "school",
          speechText: `Number ${numObj.word}. ${numObj.word}.`,
          prompt: "Nghe số đếm tiếng Anh và gõ chữ số (VD: 12):",
          answer: numObj.num,
          altAnswers: [numObj.word]
        });
      }
    }

    return shuffle(items);
  }

  function buildQuestionFromWord(w, kind, allPool) {
    const distractors = shuffle(
      allPool.filter(x => x.word.toLowerCase() !== w.word.toLowerCase() && x.vi !== w.vi)
    ).slice(0, 3);

    if (kind === "quiz") {
      const choices = shuffle([w.vi, ...distractors.map(d => d.vi)]);
      return {
        id: `W_${w.word.toLowerCase()}`,
        tag: w.isReview ? "Ôn cuốn chiếu (30%)" : "Từ mới (70%)",
        kind: "quiz",
        word: w.word,
        pos: w.pos,
        vi: w.vi,
        topicId: w.topicId,
        speechText: w.word,
        prompt: `Nghĩa tiếng Việt của từ "${w.word}" (${w.pos}) là gì?`,
        options: choices,
        answer: w.vi
      };
    }

    if (kind === "ear_phrase" || kind === "ear") {
      const phrases = [
        `This is a ${w.word}.`,
        `I can see a ${w.word}.`,
        `Look at the ${w.word}!`,
        `I like ${w.word}.`
      ];
      const phrase = phrases[Math.floor(Math.random() * phrases.length)];
      const choices = shuffle([w.word, ...distractors.map(d => d.word)]);
      return {
        id: `EAR_${w.word.toLowerCase()}`,
        tag: w.isReview ? "Luyện tai (Ôn 30%)" : "Luyện tai (Mới 70%)",
        kind: "ear_phrase",
        word: w.word,
        pos: w.pos,
        vi: w.vi,
        topicId: w.topicId,
        speechText: phrase,
        prompt: "Bấm loa nghe cụm từ tiếng Anh và chọn từ khóa con nghe được:",
        options: choices,
        answer: w.word
      };
    }

    // Spelling (Sắp xếp chữ cái)
    const cleanWord = w.word.replace(/\s+/g, "").toLowerCase();
    return {
      id: `SP_${w.word.toLowerCase()}`,
      tag: w.isReview ? "Spelling (Ôn 30%)" : "Spelling (Mới 70%)",
      kind: "spelling",
      word: w.word,
      pos: w.pos,
      vi: w.vi,
      topicId: w.topicId,
      speechText: w.word,
      prompt: `Sắp xếp chữ cái thành từ tiếng Anh có nghĩa: "${w.vi}"`,
      scrambled: shuffle(cleanWord.split("")),
      answer: w.word
    };
  }

  // ---- UI RENDERER: Flashcards ----
  function renderFlashcards(container, words, title, onDone) {
    let idx = 0;
    let flipped = false;
    let speed = 1.0;
    let knownCount = 0;

    function draw() {
      if (idx >= words.length) {
        container.innerHTML = `
          <div class="card center-box">
            <div class="big-emoji">🎉</div>
            <h3>Hoàn thành bộ Flashcard!</h3>
            <p>Con đã ôn <b>${words.length}</b> từ (Đã thuộc: <b>${knownCount}</b> từ).</p>
            <div class="btn-row">
              <button type="button" class="btn btn-primary" id="fc-restart">🔄 Lật lại từ đầu</button>
              <button type="button" class="btn btn-outline" id="fc-back">← Quay lại</button>
            </div>
          </div>`;
        container.querySelector("#fc-restart").onclick = () => { idx = 0; knownCount = 0; flipped = false; draw(); };
        container.querySelector("#fc-back").onclick = () => onDone && onDone({ knownCount, total: words.length });
        return;
      }

      const w = words[idx];
      container.innerHTML = `
        <div class="study-header">
          <div>
            <h3>🃏 Flashcard: ${title}</h3>
            <span class="muted">Thẻ ${idx + 1} / ${words.length} • Chạm vào thẻ để lật xem nghĩa</span>
          </div>
          <div class="btn-row">
            <button type="button" class="btn btn-outline btn-sm" id="fc-speed">Tốc độ: ${speed === 1 ? "1x" : "0.75x"}</button>
            <button type="button" class="btn btn-outline btn-sm" id="fc-exit">Đóng</button>
          </div>
        </div>

        <div class="flashcard-wrap">
          <div class="flashcard ${flipped ? "is-flipped" : ""}" id="fc-card">
            <div class="fc-face fc-front">
              <span class="badge">${w.pos || "n"}</span>
              <div class="fc-word">${w.word}</div>
              <button type="button" class="btn btn-primary btn-sm fc-speak-btn" id="fc-speak">🔊 Nghe giọng Anh-Anh (en-GB)</button>
              <div class="muted small-hint">👆 Bấm vào thẻ để lật mặt sau</div>
            </div>
            <div class="fc-face fc-back">
              <div class="fc-word-small">${w.word} <span class="badge">${w.pos || "n"}</span></div>
              <div class="fc-meaning">${w.vi}</div>
              <div class="fc-actions">
                <button type="button" class="btn btn-danger" id="fc-review">📌 Cần ôn lại</button>
                <button type="button" class="btn btn-success" id="fc-known">✅ Đã thuộc</button>
              </div>
            </div>
          </div>
        </div>
      `;

      const cardEl = container.querySelector("#fc-card");
      cardEl.addEventListener("click", e => {
        if (e.target.closest("button")) return;
        flipped = !flipped;
        cardEl.classList.toggle("is-flipped", flipped);
      });

      container.querySelector("#fc-speak").onclick = e => {
        e.stopPropagation();
        window.SpeechService.speak(w.word, speed);
      };

      container.querySelector("#fc-speed").onclick = () => {
        speed = speed === 1.0 ? 0.75 : 1.0;
        draw();
      };

      container.querySelector("#fc-exit").onclick = () => onDone && onDone({ knownCount, total: words.length });

      container.querySelector("#fc-known").onclick = e => {
        e.stopPropagation();
        knownCount++;
        window.StorageService.markWordMastered(w.word);
        idx++;
        flipped = false;
        draw();
      };

      container.querySelector("#fc-review").onclick = e => {
        e.stopPropagation();
        window.StorageService.addMistake({
          id: `W_${w.word.toLowerCase()}`,
          word: w.word,
          vi: w.vi,
          pos: w.pos || "n",
          topicId: w.topicId || "general"
        });
        idx++;
        flipped = false;
        draw();
      };

      // Tự động đọc nhẹ khi lật sang từ mới
      window.SpeechService.speak(w.word, speed);
    }

    draw();
  }

  // ---- UI RENDERER: Interactive Quiz / Ear Training / Spelling / Spiral Review ----
  function renderExercise(container, questions, meta, onComplete) {
    let idx = 0;
    let score = 0;
    let speed = 1.0;
    const wrongList = [];

    function draw() {
      if (idx >= questions.length) {
        const pct = Math.round((score / questions.length) * 100);
        const stars = pct >= 90 ? 5 : pct >= 75 ? 4 : pct >= 60 ? 3 : pct >= 40 ? 2 : 1;
        container.innerHTML = `
          <div class="card center-box">
            <div class="big-emoji">${pct >= 80 ? "🏆" : "🌟"}</div>
            <h3>Hoàn thành: ${meta.title}</h3>
            <div class="score-big">${score} / ${questions.length} câu đúng (${pct}%)</div>
            <div class="star-strip">${"⭐".repeat(stars)}${"☆".repeat(5 - stars)} <b>+${stars} sao</b></div>
            ${wrongList.length > 0
              ? `<p class="muted">Đã tự động lưu <b>${wrongList.length}</b> câu sai vào <b>Hộp từ hay quên</b> để bé ôn lại.</p>`
              : `<p class="success-text">Tuyệt vời! Bé không sai câu nào!</p>`}
            <div class="btn-row">
              <button type="button" class="btn btn-primary" id="ex-finish-btn">Lưu điểm & Quay lại</button>
            </div>
          </div>`;

        container.querySelector("#ex-finish-btn").onclick = async () => {
          if (onComplete) {
            await onComplete({
              score,
              total: questions.length,
              pct,
              stars,
              wrongWords: wrongList
            });
          }
        };
        return;
      }

      const q = questions[idx];
      const progressPct = Math.round((idx / questions.length) * 100);

      let bodyHtml = "";
      if (q.kind === "quiz" || q.kind === "ear_phrase") {
        bodyHtml = `
          <div class="q-audio-bar">
            <button type="button" class="btn btn-primary btn-sm" id="q-play">🔊 Nghe lại (en-GB)</button>
            <button type="button" class="btn btn-outline btn-xs" id="q-speed">${speed === 1 ? "1x" : "0.75x"}</button>
            <button type="button" class="btn btn-outline btn-xs" id="q-loop-toggle">⏸ Tạm dừng lặp</button>
          </div>
          <div class="q-prompt">${q.prompt_vi || q.prompt}</div>
          <div class="options-grid">
            ${q.options.map((opt, i) => `<button type="button" class="opt-btn" data-val="${escapeHtml(opt)}">${String.fromCharCode(65 + i)}. ${escapeHtml(opt)}</button>`).join("")}
          </div>
        `;
      } else if (q.kind === "ear_spell" || q.kind === "ear_number") {
        bodyHtml = `
          <div class="q-audio-bar">
            <button type="button" class="btn btn-primary" id="q-play">🔊 Nghe ${q.kind === "ear_spell" ? "tên & đánh vần" : "số đếm"} (en-GB)</button>
            ${q.kind === "ear_spell" ? `<button type="button" class="btn btn-outline btn-sm" id="q-spell-only">🔤 Nghe lại phần đánh vần</button>` : `<button type="button" class="btn btn-outline btn-xs" id="q-speed">${speed === 1 ? "1x" : "0.75x"}</button>`}
            <button type="button" class="btn btn-outline btn-xs" id="q-loop-toggle">⏸ Tạm dừng lặp</button>
          </div>
          <div class="q-prompt">${q.prompt_vi || q.prompt}</div>
          <div class="input-answer-row">
            <input type="text" id="q-input" class="text-input" placeholder="Gõ câu trả lời tại đây..." autocomplete="off">
            <button type="button" class="btn btn-primary" id="q-submit">Kiểm tra</button>
          </div>
        `;
      } else if (q.kind === "spelling") {
        const tiles = q.scrambled || shuffle(q.word.replace(/\s+/g, "").toLowerCase().split(""));
        bodyHtml = `
          <div class="q-audio-bar">
            <button type="button" class="btn btn-primary btn-sm" id="q-play">🔊 Nghe phát âm gợi ý</button>
            <button type="button" class="btn btn-outline btn-xs" id="q-speed">${speed === 1 ? "1x" : "0.75x"}</button>
            <button type="button" class="btn btn-outline btn-xs" id="q-loop-toggle">⏸ Tạm dừng lặp</button>
          </div>
          <div class="q-prompt">${q.prompt_vi || q.prompt}</div>
          <div class="spelling-box">
            <div class="spelling-target" id="sp-target"><span class="muted">Bấm các chữ cái bên dưới...</span></div>
            <div class="spelling-tiles" id="sp-tiles">
              ${tiles.map((ch, i) => `<button type="button" class="tile-btn" data-idx="${i}" data-ch="${ch}">${ch}</button>`).join("")}
            </div>
            <div class="btn-row" style="margin-top:12px;">
              <button type="button" class="btn btn-outline btn-sm" id="sp-clear">⌫ Xóa</button>
              <button type="button" class="btn btn-primary btn-sm" id="sp-check">✅ Kiểm tra</button>
            </div>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="study-header">
          <div>
            <h3>${meta.title}</h3>
            <span class="badge">${q.tag || "Luyện tập"}</span>
            <span class="muted">Câu ${idx + 1} / ${questions.length}</span>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="ex-quit">Thoát</button>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${progressPct}%"></div></div>
        <div class="card question-card">
          ${bodyHtml}
          <div id="q-feedback" class="q-feedback"></div>
        </div>
      `;

      container.querySelector("#ex-quit").onclick = () => {
        window.SpeechService.stopAllAudio();
        if (onComplete) onComplete(null);
      };

      const playBtn = container.querySelector("#q-play");
      const speedBtn = container.querySelector("#q-speed");
      const spellOnlyBtn = container.querySelector("#q-spell-only");
      const loopBtn = container.querySelector("#q-loop-toggle");
      const audioEn = q.audio_text_en || q.speechText || q.word || "";
      const loopMode = q.kind === "ear_spell" ? "spell" : "normal";

      const startLoop = () => {
        if (!audioEn) return;
        window.SpeechService.startAutoLoop(audioEn, { mode: loopMode, rate: speed, pauseMs: 2500 });
        if (loopBtn) loopBtn.textContent = "⏸ Tạm dừng lặp";
      };

      if (playBtn) playBtn.onclick = startLoop;
      if (spellOnlyBtn) {
        spellOnlyBtn.onclick = () => {
          window.SpeechService.stopLoop();
          if (loopBtn) loopBtn.textContent = "▶ Bật lặp";
          window.SpeechService.spellLettersOnly(audioEn, 0.78);
        };
      }
      if (loopBtn) {
        loopBtn.onclick = () => {
          if (window.SpeechService.getLoopState()) {
            window.SpeechService.stopSpeech();
            loopBtn.textContent = "▶ Bật lặp";
          } else {
            startLoop();
          }
        };
      }
      if (speedBtn) {
        speedBtn.onclick = () => {
          speed = speed === 1.0 ? 0.75 : 1.0;
          speedBtn.textContent = speed === 1 ? "1x" : "0.75x";
          startLoop();
        };
      }

      // TỰ ĐỘNG PHÁT & LẶP LIÊN TỤC (Autoplay + Loop 2.5s) cho mọi câu có audio_text_en
      if (audioEn) {
        setTimeout(startLoop, 220);
      }

      function handleAnswer(userAns) {
        // Dừng lặp ngay khi học sinh chọn đáp án xong
        window.SpeechService.stopSpeech();
        if (loopBtn) loopBtn.textContent = "▶ Nghe lại";
        const norm = s => String(s || "").trim().toLowerCase().replace(/\s+/g, "");
        const accepted = [q.answer, ...(q.altAnswers || [])].map(norm);
        const isCorrect = accepted.includes(norm(userAns));

        const fb = container.querySelector("#q-feedback");
        if (isCorrect) {
          score++;
          if (meta.isMistakeMode && q.mistakeId) {
            const res = window.StorageService.recordMistakeReview(q.mistakeId, true);
            fb.innerHTML = res.graduated
              ? `<div class="fb-ok">🎉 Chính xác! Đúng 2 lần liên tiếp → Đã gỡ khỏi Hộp từ hay quên!</div>`
              : `<div class="fb-ok">✅ Chính xác! (Chuỗi đúng: ${res.streak}/2 — Đúng thêm 1 lần nữa sẽ gỡ khỏi hộp!)</div>`;
          } else {
            fb.innerHTML = `<div class="fb-ok">✅ Chính xác! <b>${q.word}</b> = ${q.vi || q.answer}</div>`;
          }
        } else {
          wrongList.push(`${q.word} (${q.answer})`);
          if (meta.isMistakeMode && q.mistakeId) {
            window.StorageService.recordMistakeReview(q.mistakeId, false);
          } else if (q.word) {
            window.StorageService.addMistake({
              id: `W_${String(q.word).toLowerCase()}`,
              word: q.word,
              vi: q.vi || q.answer,
              pos: q.pos || "n",
              topicId: q.topicId || "general"
            });
          }
          fb.innerHTML = `<div class="fb-err">❌ Chưa đúng! Đáp án đúng là: <b>${escapeHtml(q.answer)}</b> ${q.vi ? `(${escapeHtml(q.vi)})` : ""}</div>`;
        }

        fb.innerHTML += `<button type="button" class="btn btn-primary btn-sm" id="q-next" style="margin-top:10px;">Câu tiếp theo →</button>`;
        container.querySelectorAll(".opt-btn, #q-submit, #sp-check").forEach(b => (b.disabled = true));
        container.querySelector("#q-next").onclick = () => {
          idx++;
          draw();
        };
      }

      if (q.kind === "quiz" || q.kind === "ear_phrase") {
        container.querySelectorAll(".opt-btn").forEach(btn => {
          btn.onclick = () => {
            btn.classList.add("selected");
            handleAnswer(btn.getAttribute("data-val"));
          };
        });
      } else if (q.kind === "ear_spell" || q.kind === "ear_number") {
        const inp = container.querySelector("#q-input");
        const sub = container.querySelector("#q-submit");
        sub.onclick = () => handleAnswer(inp.value);
        inp.addEventListener("keydown", e => {
          if (e.key === "Enter") handleAnswer(inp.value);
        });
        inp.focus();
      } else if (q.kind === "spelling") {
        const built = [];
        const targetEl = container.querySelector("#sp-target");
        const tileBtns = container.querySelectorAll(".tile-btn");

        function updateTarget() {
          targetEl.innerHTML = built.length
            ? built.map(b => `<span class="built-letter">${b.ch}</span>`).join("")
            : `<span class="muted">Bấm các chữ cái bên dưới...</span>`;
        }

        tileBtns.forEach(tb => {
          tb.onclick = () => {
            if (tb.disabled) return;
            tb.disabled = true;
            tb.classList.add("used");
            built.push({ idx: tb.dataset.idx, ch: tb.dataset.ch, btn: tb });
            updateTarget();
          };
        });

        container.querySelector("#sp-clear").onclick = () => {
          built.forEach(b => { b.btn.disabled = false; b.btn.classList.remove("used"); });
          built.length = 0;
          updateTarget();
        };

        container.querySelector("#sp-check").onclick = () => {
          handleAnswer(built.map(b => b.ch).join(""));
        };
      }
    }

    draw();
  }

  function getAllCoreGrammarQuestions(preferGrammarId = null) {
    const cg = window.CORE_GRAMMAR || {};
    let list = [];
    Object.values(cg).forEach(g => {
      (g.questions || []).forEach(q => {
        list.push({
          id: q.id,
          tag: `Ngữ pháp cốt lõi • ${g.short}`,
          kind: "quiz",
          easy: !!q.easy,
          word: q.answer,
          vi: q.vi,
          pos: "grammar",
          topicId: g.id,
          prompt_vi: q.prompt_vi || q.prompt,
          prompt: q.prompt_vi || q.prompt,
          audio_text_en: q.audio_text_en || q.answer,
          speechText: q.audio_text_en || q.answer,
          options: shuffle(q.options),
          answer: q.answer
        });
      });
    });
    if (preferGrammarId) {
      const preferred = shuffle(list.filter(x => x.topicId === preferGrammarId));
      const others = shuffle(list.filter(x => x.topicId !== preferGrammarId));
      return [...preferred, ...others];
    }
    return shuffle(list);
  }

  function generateGrammarExercise(grammarId) {
    const cg = window.CORE_GRAMMAR || {};
    const g = cg[grammarId];
    if (!g) return getAllCoreGrammarQuestions().slice(0, 8);
    return shuffle(g.questions).map(q => ({
      id: q.id,
      tag: `${g.icon} ${g.short}`,
      kind: "quiz",
      word: q.answer,
      vi: q.vi,
      pos: "grammar",
      topicId: g.id,
      prompt_vi: q.prompt_vi || q.prompt,
      prompt: q.prompt_vi || q.prompt,
      audio_text_en: q.audio_text_en || q.answer,
      speechText: q.audio_text_en || q.answer,
      options: shuffle(q.options),
      answer: q.answer
    }));
  }

  /**
   * Luyện tập hằng ngày (Daily Challenge - 5 phút, 9 câu):
   * - 3 câu ĐẦU là câu DỄ (tạo đà tự tin, xóa điểm 0)
   * - 6 câu SAU trộn từ Hộp từ hay quên + 4 điểm ngữ pháp cốt lõi + 11 chủ đề từ vựng
   */
  function generateDailyChallenge() {
    const allPool = getAllVocabFlat();
    const easyTopicWords = shuffle(getWordsForTopics(["clothes", "food", "toys", "body", "transport"]));
    const easyGrammar = getAllCoreGrammarQuestions().filter(q => q.easy);

    // 1. 3 câu DỄ lên đầu để bé tự tin tuyệt đối
    const warmup = [];
    if (easyTopicWords[0]) {
      const q1 = buildQuestionFromWord({ ...easyTopicWords[0], isReview: false }, "quiz", allPool);
      q1.tag = "🌟 Khởi động dễ (Câu 1)";
      warmup.push(q1);
    }
    if (easyGrammar[0]) {
      const q2 = { ...easyGrammar[0], tag: "🌟 Khởi động dễ (Ngữ pháp)" };
      warmup.push(q2);
    }
    if (easyTopicWords[1]) {
      const q3 = buildQuestionFromWord({ ...easyTopicWords[1], isReview: false }, "ear_phrase", allPool);
      q3.tag = "🌟 Khởi động dễ (Nghe nhẹ)";
      warmup.push(q3);
    }

    // 2. Lấy tối đa 2 câu từ Hộp từ hay quên (nếu có)
    const mistakeQs = buildMistakeReviewQuestions().slice(0, 2);

    // 3. Lấy 2 câu từ 4 điểm ngữ pháp cốt lõi
    const grammarQs = getAllCoreGrammarQuestions()
      .filter(q => !warmup.some(w => w.id === q.id))
      .slice(0, 2);

    // 4. Bổ sung từ 11 chủ đề (Quiz + Spelling) cho đủ 9 câu
    const needed = Math.max(2, 9 - warmup.length - mistakeQs.length - grammarQs.length);
    const vocabQs = shuffle(allPool).slice(0, needed).map((w, idx) =>
      buildQuestionFromWord({ ...w, isReview: false }, idx % 2 === 0 ? "spelling" : "quiz", allPool)
    );

    // Giữ 3 câu dễ ở đầu, xáo trộn 6 câu sau
    return [...warmup, ...shuffle([...mistakeQs, ...grammarQs, ...vocabQs])];
  }

  function buildMistakeReviewQuestions() {
    const mistakes = window.StorageService.getMistakes();
    const allPool = getAllVocabFlat();
    return mistakes.map((m, i) => {
      const q = buildQuestionFromWord(m, i % 2 === 0 ? "quiz" : "spelling", allPool);
      q.mistakeId = m.id;
      q.tag = `Hộp từ hay quên (${m.streak || 0}/2 lần đúng)`;
      return q;
    });
  }

  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  return {
    getAllVocabFlat,
    getWordsForTopics,
    getWordsForSession,
    generateSpiralExercise,
    generateGrammarExercise,
    generateDailyChallenge,
    renderFlashcards,
    renderExercise,
    buildMistakeReviewQuestions
  };
})();
