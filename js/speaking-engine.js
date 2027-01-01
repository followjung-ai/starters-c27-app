/**
 * Interactive Speaking Engine – Cambridge Pre A1 Starters
 * - Intro -> Part 1 (Chạm Point & Kéo thả 8 Object Cards tự do lên tranh, ẩn vùng gợi ý mặc định)
 * - Part 2, 3, 4: Mỗi bước 1 câu hỏi riêng biệt
 * - Practice Mode: [💡 Xem nghĩa câu hỏi] trước khi nói -> [🎙 Thu âm] (MediaRecorder + Web Speech Recognition) -> Chấm điểm tự do trước -> CHỈ SAU KHI CHẤM mới mở [💡 Gợi ý câu trả lời mẫu] + [▶ Nghe mẫu (en-GB)] + [🔴 Thu âm lại].
 * - Exam Mode: Ẩn toàn bộ nghĩa câu hỏi, gợi ý, nghe chậm và câu mẫu.
 */
window.SpeakingEngine = (function () {
  const TOPIC_KEYWORDS = {
    yesno: ["yes", "no", "yeah", "yep", "nope", "do", "don't", "dont", "like", "love", "hate", "have", "haven't", "got", "play", "sure", "of course", "not"],
    fruit: ["apple", "apples", "banana", "bananas", "mango", "mangoes", "orange", "oranges", "grape", "grapes", "pear", "pears", "watermelon", "pineapple", "strawberry", "strawberries", "kiwi", "peach", "lemon", "lime", "coconut", "cherry", "cherries", "melon", "papaya", "guava", "durian", "lychee", "fruit"],
    animal: ["dog", "dogs", "puppy", "cat", "cats", "kitten", "bird", "birds", "fish", "rabbit", "rabbits", "bunny", "hamster", "turtle", "monkey", "monkeys", "elephant", "lion", "tiger", "bear", "horse", "cow", "sheep", "goat", "duck", "chicken", "frog", "giraffe", "hippo", "zebra", "snake", "spider", "lizard", "panda", "dolphin", "whale", "pet", "animal"],
    food: ["bread", "egg", "eggs", "milk", "rice", "noodle", "noodles", "pho", "soup", "cake", "cereal", "sandwich", "burger", "pizza", "chicken", "meat", "fish", "sausage", "bacon", "cheese", "butter", "toast", "banana", "apple", "fruit", "juice", "water", "tea", "chocolate", "pancake", "porridge", "bun", "eat", "have"],
    sport: ["football", "soccer", "basketball", "tennis", "badminton", "swimming", "swim", "baseball", "volleyball", "table tennis", "ping pong", "hockey", "running", "run", "cycling", "bike", "riding", "skating", "skateboarding", "golf", "karate", "chess", "sport", "play"],
    place: ["house", "flat", "apartment", "home", "city", "town", "village", "street", "road", "hanoi", "saigon", "ho chi minh", "vietnam", "da nang", "hai phong", "can tho", "live", "in", "near", "big", "small"],
    people: ["friend", "friends", "brother", "sister", "mum", "mom", "mother", "dad", "father", "parent", "parents", "family", "cousin", "grandma", "grandpa", "classmate", "classmates", "dog", "cat", "with", "my"]
  };

  function evaluateSpokenAnswer(step, rawTranscript) {
    const clean = String(rawTranscript || "").trim();
    const norm = clean.toLowerCase().replace(/[^a-z0-9'\s]/g, " ").replace(/\s+/g, " ").trim();
    const words = norm ? norm.split(" ") : [];

    if (!clean || norm.length < 2) {
      return {
        transcript: clean,
        status: "warn",
        message: "💡 Hệ thống chưa nghe rõ câu trả lời tiếng Anh của con. Con thử nói to hơn hoặc gõ lại để chấm nhé!"
      };
    }

    if (step.evalType === "describe") {
      const descKeywords = [
        ...(Array.isArray(step.keywords) ? step.keywords : []),
        "painting", "paint", "drawing", "draw", "sitting", "sit", "standing", "floor",
        "wearing", "happy", "smiling", "smile", "boy", "girl", "he is", "he's", "she is", "she's"
      ];
      const hit = descKeywords.some(kw => {
        const k = kw.toLowerCase();
        return words.includes(k) || norm.includes(k);
      });
      if (hit) {
        return {
          transcript: clean,
          status: "ok",
          message: "✅ Giỏi lắm! Con miêu tả đúng về bạn ấy rồi!"
        };
      }
      return {
        transcript: clean,
        status: "warn",
        message: "💡 Con thử miêu tả thêm về hành động, quần áo hoặc màu sắc của bạn ấy nhé!"
      };
    }

    if (step.evalType === "fixed" && Array.isArray(step.keywords) && step.keywords.length) {
      const hit = step.keywords.some(kw => {
        const k = kw.toLowerCase();
        return words.includes(k) || norm.includes(k);
      });
      if (hit) {
        return {
          transcript: clean,
          status: "ok",
          message: "✅ Đúng rồi! Con trả lời chính xác từ khóa chính!"
        };
      }
      return {
        transcript: clean,
        status: "warn",
        message: "💡 Chưa khớp đáp án chính, con thử nghe câu mẫu rồi nói lại nhé!"
      };
    }

    // Open-ended / free-answer question
    const topic = step.topic || "";
    if (topic === "name") {
      if (clean.length >= 2) {
        return {
          transcript: clean,
          status: "ok",
          message: "✅ Tốt lắm! Con đã giới thiệu tên rất tự tin!"
        };
      }
    }

    const topicList = TOPIC_KEYWORDS[topic] || [];
    const topicHit = topicList.some(kw => words.includes(kw) || norm.includes(kw));
    if (topicHit || words.length >= 3) {
      return {
        transcript: clean,
        status: "ok",
        message: "✅ Tốt lắm! Con đã trả lời đúng ý!"
      };
    }

    return {
      transcript: clean,
      status: "warn",
      message: "💡 Câu trả lời hơi ngắn hoặc chưa rõ ý, con thử nghe mẫu rồi nói lại nhé!"
    };
  }

  function playChime(ok) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      if (ok) {
        osc.type = "sine";
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.14);
        gain.gain.setValueAtTime(0.18, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.32);
        osc.start();
        osc.stop(ctx.currentTime + 0.34);
      } else {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(260, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(190, ctx.currentTime + 0.16);
        gain.gain.setValueAtTime(0.14, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
        osc.start();
        osc.stop(ctx.currentTime + 0.22);
      }
      setTimeout(() => { try { ctx.close(); } catch {} }, 450);
    } catch {}
  }

  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }
  function escapeAttr(s) { return escapeHtml(s); }

  function renderInteractive(container, config, state, callbacks, opts = {}) {
    const allSteps = config.steps || [];
    const examMode = opts.examMode || "practice";
    const isExam = examMode === "exam";
    const partFilter = Number(opts.partFilter || 0);
    const partNumbers = Array.isArray(opts.partNumbers) && opts.partNumbers.length
      ? opts.partNumbers.map(Number)
      : [1, 2, 3, 4];
    const partIdx = partFilter > 0 ? partNumbers.indexOf(partFilter) : -1;
    const prevPartNum = partIdx > 0 ? partNumbers[partIdx - 1] : null;
    const nextPartNum = (partIdx >= 0 && partIdx < partNumbers.length - 1) ? partNumbers[partIdx + 1] : null;
    const isLastPart = partFilter > 0 && partIdx === partNumbers.length - 1;

    const steps = partFilter > 0
      ? allSteps.filter(s => String(s.id || "").startsWith(`SP_P${partFilter}_`))
      : allSteps;
    if (!steps.length) return;

    if (!state.spInteractive) {
      state.spInteractive = {
        stepIdx: 0,
        partStepIdx: {},
        doneMap: {},      // stepId -> true
        graded: {},       // stepId -> { transcript, status, message }
        subPhase: {},     // for pick_and_place: stepId -> "pick" | "place" | "done"
        placedCards: {},  // dropZoneKey -> cardId
        cardOrder: null   // shuffled card IDs for this session
      };
    }
    const sp = state.spInteractive;
    if (!sp.partStepIdx) sp.partStepIdx = {};
    if (!sp.graded) sp.graded = {};

    const idxKey = String(partFilter);
    let curIdx = partFilter > 0 ? (sp.partStepIdx[idxKey] || 0) : (sp.stepIdx || 0);
    if (curIdx < 0 || curIdx >= steps.length) curIdx = 0;
    const setCurIdx = v => {
      curIdx = v;
      if (partFilter > 0) sp.partStepIdx[idxKey] = v;
      else sp.stepIdx = v;
    };

    // Xáo trộn thứ tự 8 thẻ Object Cards mỗi phiên làm bài mới (Fisher-Yates)
    const allP1Cards = config.part1Cards || [];
    if (!Array.isArray(sp.cardOrder) || sp.cardOrder.length !== allP1Cards.length) {
      const ids = allP1Cards.map(c => c.id);
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
      sp.cardOrder = ids;
    }

    let activeRecordingId = null;
    let activeRecognition = null;
    let liveTranscript = "";
    let selectedCardId = null;
    let wrongTries = {};
    let hintRevealed = {};
    let autoAdvanceTimer = null;

    function clearAutoAdvance() {
      if (autoAdvanceTimer) {
        clearTimeout(autoAdvanceTimer);
        autoAdvanceTimer = null;
      }
    }

    function stopRecognition() {
      if (activeRecognition) {
        try { activeRecognition.onend = null; activeRecognition.stop(); } catch {}
        activeRecognition = null;
      }
    }

    function save() {
      if (callbacks && callbacks.onPersist) callbacks.onPersist();
    }

    function draw() {
      clearAutoAdvance();
      stopRecognition();
      window.SpeechService.stopAllAudio();

      const step = steps[curIdx];
      const total = steps.length;
      const pct = Math.round(((curIdx + 1) / total) * 100);

      const isPickPlace = step.mode === "pick_and_place";
      const curPhase = isPickPlace ? (sp.subPhase[step.id] || "pick") : "";
      const examinerText = isPickPlace
        ? (curPhase === "pick" ? step.pickExaminerEn : step.placeExaminerEn)
        : step.examinerEn;
      const backupText = isPickPlace
        ? (curPhase === "pick" ? "" : (step.placeBackupEn || ""))
        : (step.backupEn || "");
      const hintText = isPickPlace
        ? (curPhase === "pick" ? step.pickHintVi : step.placeHintVi)
        : (step.hintVi || "");

      const showScene = ["scene_intro", "point_scene", "pick_and_place", "scene_speak"].includes(step.mode);
      const showCardTray = step.mode === "pick_and_place";
      const showSingleCard = step.mode === "card_speak" && step.cardImage;
      const showRecorder = ["speak", "scene_speak", "card_speak"].includes(step.mode);

      const gradedInfo = sp.graded[step.id] || null;
      const recUrl = (state.speakingRecordings || {})[step.id] || "";
      const isSpoken = !!sp.doneMap[step.id];

      // Build scene overlays
      let overlaysHtml = "";
      if (showScene) {
        const hsMap = config.hotspots || {};
        if (step.highlightKey && hsMap[step.highlightKey]) {
          const h = hsMap[step.highlightKey];
          overlaysHtml += `<div class="sp-highlight-ring" style="left:${h.x}%;top:${h.y}%;width:${h.r || 16}%;height:${h.rh || 24}%;"></div>`;
        }
        if (step.mode === "point_scene") {
          const pointKeys = config.pointHotspotKeys || Object.keys(hsMap);
          pointKeys.forEach(k => {
            const h = hsMap[k];
            if (!h) return;
            const isTarget = k === step.targetKey;
            const isFound = isTarget && sp.doneMap[step.id];
            overlaysHtml += `
              <button type="button" class="sp-point-zone ${isFound ? "sp-found" : ""}" data-hkey="${k}"
                style="left:${h.x}%;top:${h.y}%;width:${h.r || 15}%;height:${h.rh || 22}%;"
                aria-label="Chạm vị trí ${escapeAttr(h.label || k)}">
                ${isFound ? `<span class="sp-found-check">✓</span>` : ""}
              </button>`;
          });
        }
        if (step.mode === "pick_and_place") {
          Object.entries(sp.placedCards || {}).forEach(([dzKey, cId]) => {
            const dz = (config.dropZones || {})[dzKey];
            const cardObj = (config.part1Cards || []).find(c => c.id === cId);
            if (!dz || !cardObj) return;
            overlaysHtml += `
              <div class="sp-placed-card" style="left:${dz.x}%;top:${dz.y}%;">
                <img src="${cardObj.image}" alt="${escapeAttr(cardObj.label)}">
                <span class="sp-placed-tick">✓</span>
              </div>`;
          });
          if (curPhase === "place" && step.dropZoneKey && (config.dropZones || {})[step.dropZoneKey]) {
            const dz = config.dropZones[step.dropZoneKey];
            const showHintGlow = !isExam && (!!hintRevealed[step.id] || (wrongTries[step.id] || 0) >= 2);
            overlaysHtml += `
              <div class="sp-drop-zone-hint ${showHintGlow ? "" : "hidden"}" id="sp-hint-dropzone" data-dz="${step.dropZoneKey}" style="left:${dz.x}%;top:${dz.y}%;"></div>`;
          }
        }
      }

      // Build Part 1 Object Cards Tray (8 cards in shuffled order, 2 rows x 4 cols)
      let trayHtml = "";
      if (showCardTray) {
        const cardById = {};
        (config.part1Cards || []).forEach(c => { cardById[c.id] = c; });
        const cards = (sp.cardOrder || []).map(id => cardById[id]).filter(Boolean);
        const placedIds = new Set(Object.values(sp.placedCards || {}));
        trayHtml = `
          <div class="sp-tray-wrap">
            <div class="sp-tray-title">
              ${curPhase === "pick"
                ? `👇 Bước 1: Tìm và chạm đúng thẻ đồ vật giám khảo vừa hỏi (trong ${cards.length} thẻ):`
                : curPhase === "place"
                  ? "✋ Bước 2: Kéo thả thẻ đang sáng vào ĐÚNG VỊ TRÍ trên tranh (hoặc chạm thẻ rồi chạm thẳng lên tranh):"
                  : "✅ Con đã đặt thẻ chính xác rồi!"}
            </div>
            <div class="sp-tray-grid">
              ${cards.map(c => {
                const isPlaced = placedIds.has(c.id);
                const isTargetPick = curPhase === "place" && c.id === step.cardId && !isPlaced;
                const isSel = selectedCardId === c.id;
                return `
                  <div class="sp-obj-card ${isPlaced ? "sp-card-placed" : ""} ${isTargetPick ? "sp-card-ready" : ""} ${isSel ? "sp-card-selected" : ""}"
                    data-cid="${c.id}" tabindex="0" role="button" aria-label="${escapeAttr(c.label)}">
                    <img src="${c.image}" alt="${escapeAttr(c.label)}" draggable="false">
                    ${isPlaced ? `<span class="sp-card-done-badge">✓ Đã đặt</span>` : ""}
                  </div>`;
              }).join("")}
            </div>
          </div>
        `;
      }

      // Build Spoken Evaluation & Post-Grading Sample Reveal (ONLY revealed AFTER grading in Practice Mode!)
      let speechResultHtml = "";
      if (showRecorder && gradedInfo) {
        speechResultHtml = `
          <div class="sp-eval-box ${gradedInfo.status === "ok" ? "sp-eval-ok" : "sp-eval-warn"}">
            <div class="sp-transcript-line">🗣️ <b>Con vừa nói:</b> “${escapeHtml(gradedInfo.transcript || "(Chưa nhận diện được chữ)")}”</div>
            <div class="sp-grade-msg">${escapeHtml(gradedInfo.message)}</div>
            ${(!isExam && step.sampleAnswer) ? `
              <div class="sp-sample-reveal">
                <div class="sp-sample-head">💡 <b>Gợi ý thêm câu trả lời mẫu:</b> <i>“${escapeHtml(step.sampleAnswer)}”</i></div>
                <div class="btn-row" style="margin-top:6px;">
                  <button type="button" class="btn btn-primary btn-xs" id="sp-play-sample">▶ Nghe mẫu (en-GB)</button>
                  <button type="button" class="btn btn-outline btn-xs" id="sp-retry-rec">🔴 Thu âm lại</button>
                </div>
              </div>
            ` : ""}
          </div>
        `;
      }

      const SpeechRecAPI = window.SpeechRecognition || window.webkitSpeechRecognition;

      container.innerHTML = `
        <div class="card sp-interactive-card">
          <div class="sp-step-header">
            <div>
              <span class="badge badge-accent">${escapeHtml(step.partLabel)}</span>
              <span class="muted" style="margin-left:8px;font-weight:800;">Bước ${curIdx + 1} / ${total}</span>
            </div>
            <div class="sp-progress-bar-mini"><div style="width:${pct}%;"></div></div>
          </div>

          <div class="sp-examiner-box">
            <div class="sp-examiner-avatar">👩‍🏫</div>
            <div class="sp-examiner-bubble">
              <div class="sp-examiner-text">“${escapeHtml(examinerText)}”</div>
              <div class="btn-row" style="margin-top:8px;">
                <button type="button" class="btn btn-primary btn-sm" id="sp-play-examiner">🔊 Nghe giám khảo (en-GB)</button>
                ${!isExam ? `<button type="button" class="btn btn-outline btn-xs" id="sp-play-slow">🐢 Nghe chậm 0.8x</button>` : ""}
                ${(!isExam && step.questionVi) ? `<button type="button" class="btn btn-outline btn-xs" id="sp-toggle-qvi">💡 Xem nghĩa câu hỏi</button>` : ""}
                ${(!isExam && (backupText || (isPickPlace && hintText))) ? `<button type="button" class="btn btn-outline btn-xs" id="sp-toggle-help">🗣️ Back-up question</button>` : ""}
              </div>

              ${(!isExam && step.questionVi) ? `
              <div id="sp-qvi-box" class="sp-qvi-box hidden">
                🇻🇳 <b>Nghĩa câu hỏi:</b> ${escapeHtml(step.questionVi)}
              </div>` : ""}

              ${!isExam ? `
              <div id="sp-help-drawer" class="sp-help-drawer hidden">
                ${backupText ? `<div>🗣️ <b>Back-up question:</b> <i>“${escapeHtml(backupText)}”</i> <button type="button" class="btn btn-outline btn-xs" id="sp-play-backup" style="margin-left:6px;">🔊 Nghe</button></div>` : ""}
                ${(isPickPlace && hintText) ? `<div>💡 <b>Gợi ý:</b> ${escapeHtml(hintText)}</div>` : ""}
              </div>` : ""}
            </div>
          </div>

          <div id="sp-action-fb" class="sp-action-fb"></div>

          ${showScene ? `
            <div class="sp-scene-stage" id="sp-scene-stage">
              <img src="${config.sceneImage}" alt="Kitchen Scene" class="sp-scene-img" draggable="false">
              ${overlaysHtml}
            </div>
          ` : ""}

          ${trayHtml}

          ${showSingleCard ? `
            <div class="sp-single-card-wrap">
              <div class="sp-single-card">
                <img src="${step.cardImage}" alt="Object Card">
              </div>
            </div>
          ` : ""}

          ${showRecorder ? `
            <div class="sp-recorder-wrap">
              <div class="sp-recorder-bar">
                <button type="button" class="btn btn-danger btn-sm" id="sp-rec-btn">${gradedInfo ? "🔴 Thu âm lại" : "🎙️ Thu âm trả lời"}</button>
                <span id="sp-live-status" class="muted" style="font-size:0.86rem;">
                  ${SpeechRecAPI ? "Bấm Thu âm, trả lời bằng tiếng Anh rồi bấm Dừng để chấm điểm tự động." : "Bấm Thu âm để nghe lại giọng, hoặc gõ câu trả lời tiếng Anh bên dưới để chấm."}
                </span>
                <label class="sp-done-check" style="margin-left:auto;">
                  <input type="checkbox" id="sp-spoken-chk" ${isSpoken ? "checked" : ""}> Đã trả lời
                </label>
              </div>
              <div id="sp-live-transcript" class="sp-live-transcript hidden"></div>
              <div id="sp-rec-playback" class="sp-audio-playback">
                ${recUrl ? `<audio controls src="${recUrl}"></audio>` : ""}
              </div>
              ${speechResultHtml}
              <div class="sp-fallback-type-row">
                <input type="text" id="sp-type-answer" class="text-input" placeholder="Hoặc gõ câu trả lời tiếng Anh của con nếu máy không có mic..." autocomplete="off">
                <button type="button" class="btn btn-outline btn-xs" id="sp-type-grade-btn">✅ Chấm câu trả lời</button>
              </div>
            </div>
          ` : ""}

          <div class="sp-nav-footer">
            <button type="button" class="btn btn-outline" id="sp-prev-btn" ${curIdx === 0 ? "disabled" : ""}>← Câu trước</button>
            ${curIdx < total - 1
              ? `<button type="button" class="btn btn-primary" id="sp-next-btn">Câu tiếp →</button>`
              : (!isExam && partFilter > 0 && !isLastPart
                  ? `<button type="button" class="btn btn-outline" id="sp-finish-btn">✓ Chấm điểm Part ${partFilter}</button>`
                  : (partFilter === 0 ? `<button type="button" class="btn btn-success btn-lg" id="sp-finish-btn">${isExam ? "🏅 Hoàn thành Speaking & Nhận Chứng chỉ" : "✅ Hoàn thành buổi Luyện tập"}</button>` : `<span></span>`))}
          </div>
          <div id="sp-part-result"></div>

          ${partFilter > 0 ? `
            <div class="exam-bottom-bar" style="margin-top:14px;">
              ${prevPartNum
                ? `<button type="button" class="btn btn-outline" id="sp-part-prev" data-target-part="${prevPartNum}">← Quay lại Part ${prevPartNum}</button>`
                : `<span></span>`}
              ${nextPartNum
                ? `<button type="button" class="btn btn-primary btn-lg" id="sp-part-next" data-target-part="${nextPartNum}">Sang Part ${nextPartNum} →</button>`
                : `<button type="button" class="btn btn-success btn-lg" id="sp-part-submit">🏅 Nộp bài / Hoàn thành</button>`}
            </div>
          ` : ""}
        </div>
      `;

      // Auto-speak examiner prompt (Singleton Audio Controller)
      window.SpeechService.speak(examinerText, isExam ? 1.0 : 0.92);

      // Examiner audio buttons
      container.querySelector("#sp-play-examiner").onclick = () => window.SpeechService.speak(examinerText, isExam ? 1.0 : 0.92);
      const slowBtn = container.querySelector("#sp-play-slow");
      if (slowBtn) slowBtn.onclick = () => window.SpeechService.speak(examinerText, 0.78);

      // Toggle Vietnamese question meaning (Practice mode only)
      const qviBtn = container.querySelector("#sp-toggle-qvi");
      const qviBox = container.querySelector("#sp-qvi-box");
      if (qviBtn && qviBox) {
        qviBtn.onclick = () => qviBox.classList.toggle("hidden");
      }

      // Toggle Back-up question (Practice mode only — NEVER reveals sampleAnswer!)
      const helpBtn = container.querySelector("#sp-toggle-help");
      const helpDrawer = container.querySelector("#sp-help-drawer");
      if (helpBtn && helpDrawer) {
        helpBtn.onclick = () => {
          const opening = helpDrawer.classList.contains("hidden");
          helpDrawer.classList.toggle("hidden");
          if (opening && step.mode === "pick_and_place" && curPhase === "place") {
            hintRevealed[step.id] = true;
            const hz = container.querySelector("#sp-hint-dropzone");
            if (hz) hz.classList.remove("hidden");
          }
        };
      }
      const backupBtn = container.querySelector("#sp-play-backup");
      if (backupBtn && backupText) {
        backupBtn.onclick = () => window.SpeechService.speak(backupText, 0.9);
      }

      // Post-grading sample playback & retry buttons
      const playSampleBtn = container.querySelector("#sp-play-sample");
      if (playSampleBtn && step.sampleAnswer) {
        playSampleBtn.onclick = () => window.SpeechService.speak(step.sampleAnswer, 0.9);
      }
      const retryRecBtn = container.querySelector("#sp-retry-rec");
      if (retryRecBtn) {
        retryRecBtn.onclick = () => {
          const mainRec = container.querySelector("#sp-rec-btn");
          if (mainRec) mainRec.click();
        };
      }

      const fbEl = container.querySelector("#sp-action-fb");
      const showFb = (ok, msg) => {
        if (!fbEl) return;
        fbEl.className = ok ? "sp-action-fb fb-ok" : "sp-action-fb fb-err";
        fbEl.innerHTML = msg;
      };

      // ---- MODE: point_scene ----
      if (step.mode === "point_scene") {
        container.querySelectorAll(".sp-point-zone").forEach(btn => {
          btn.onclick = () => {
            const key = btn.dataset.hkey;
            if (key === step.targetKey) {
              playChime(true);
              sp.doneMap[step.id] = true;
              btn.classList.add("sp-found");
              btn.innerHTML = `<span class="sp-found-check">✓</span>`;
              showFb(true, "🎉 Ting! Chính xác rồi! Con bấm <b>Tiếp tục →</b> nhé!");
              save();
            } else {
              playChime(false);
              btn.classList.add("sp-wrong-flash");
              setTimeout(() => btn.classList.remove("sp-wrong-flash"), 450);
              showFb(false, "❌ Chưa đúng chỗ đó rồi, con nhìn kỹ lại tranh và chạm lại nhé!");
            }
          };
        });
      }

      // ---- MODE: pick_and_place ----
      if (step.mode === "pick_and_place") {
        const stageEl = container.querySelector("#sp-scene-stage");
        const dz = (config.dropZones || {})[step.dropZoneKey];

        const completePlacement = () => {
          playChime(true);
          sp.placedCards[step.dropZoneKey] = step.cardId;
          sp.subPhase[step.id] = "done";
          sp.doneMap[step.id] = true;
          selectedCardId = null;
          save();
          draw();
          const newFb = container.querySelector("#sp-action-fb");
          if (newFb) {
            newFb.className = "sp-action-fb fb-ok";
            newFb.innerHTML = "🎉 Ting! Chính xác rồi! Đang chuyển sang câu tiếp theo...";
          }
          if (curIdx < total - 1) {
            autoAdvanceTimer = setTimeout(() => {
              setCurIdx(curIdx + 1);
              selectedCardId = null;
              save();
              draw();
            }, 1250);
          }
        };

        const evaluateDropAtClientXY = (clientX, clientY) => {
          if (!stageEl || !dz) return;
          const rect = stageEl.getBoundingClientRect();
          if (clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) {
            playChime(false);
            showFb(false, "✋ Con kéo thẻ thả lên trong bức tranh nhé!");
            return;
          }
          const px = ((clientX - rect.left) / rect.width) * 100;
          const py = ((clientY - rect.top) / rect.height) * 100;
          const tolX = dz.rx || 13;
          const tolY = dz.ry || 16;

          if (Math.abs(px - dz.x) <= tolX && Math.abs(py - dz.y) <= tolY) {
            completePlacement();
          } else {
            playChime(false);
            wrongTries[step.id] = (wrongTries[step.id] || 0) + 1;
            const missDot = document.createElement("div");
            missDot.className = "sp-miss-ripple";
            missDot.style.left = `${px}%`;
            missDot.style.top = `${py}%`;
            stageEl.appendChild(missDot);
            setTimeout(() => missDot.remove(), 650);

            if (!isExam && wrongTries[step.id] >= 2) {
              hintRevealed[step.id] = true;
              const hz = container.querySelector("#sp-hint-dropzone");
              if (hz) hz.classList.remove("hidden");
              if (helpDrawer) helpDrawer.classList.remove("hidden");
              showFb(false, "❌ Chưa đúng chỗ rồi, con nghe lại nhé! Cô đã mở nhẹ gợi ý vùng sáng & câu hỏi phụ cho con.");
            } else {
              showFb(false, "❌ Chưa đúng chỗ rồi, con nghe lại nhé!");
            }
          }
        };

        if (stageEl && curPhase === "place") {
          stageEl.style.cursor = "crosshair";
          stageEl.onclick = e => {
            if (selectedCardId === step.cardId || curPhase === "place") {
              evaluateDropAtClientXY(e.clientX, e.clientY);
            }
          };
        }

        container.querySelectorAll(".sp-obj-card").forEach(cardEl => {
          const cid = cardEl.dataset.cid;
          if (cardEl.classList.contains("sp-card-placed")) return;

          if (curPhase === "pick") {
            cardEl.onclick = () => {
              if (cid === step.cardId) {
                playChime(true);
                sp.subPhase[step.id] = "place";
                selectedCardId = cid;
                save();
                draw();
              } else {
                playChime(false);
                cardEl.classList.add("sp-wrong-flash");
                setTimeout(() => cardEl.classList.remove("sp-wrong-flash"), 450);
                showFb(false, "❌ Chưa đúng, con tìm lại nhé!");
              }
            };
          } else if (curPhase === "place" && cid === step.cardId) {
            let dragging = false;
            let moved = false;
            let startX = 0, startY = 0;
            let ghost = null;

            cardEl.addEventListener("pointerdown", e => {
              e.preventDefault();
              dragging = true;
              moved = false;
              startX = e.clientX;
              startY = e.clientY;
              cardEl.setPointerCapture(e.pointerId);
            });

            cardEl.addEventListener("pointermove", e => {
              if (!dragging) return;
              const dx = e.clientX - startX;
              const dy = e.clientY - startY;
              if (!moved && Math.hypot(dx, dy) > 8) {
                moved = true;
                ghost = document.createElement("div");
                ghost.className = "sp-drag-ghost";
                const imgSrc = cardEl.querySelector("img")?.src || "";
                ghost.innerHTML = `<img src="${imgSrc}" alt="">`;
                document.body.appendChild(ghost);
                cardEl.classList.add("sp-dragging-src");
              }
              if (ghost) {
                ghost.style.left = `${e.clientX}px`;
                ghost.style.top = `${e.clientY}px`;
              }
            });

            const endDrag = e => {
              if (!dragging) return;
              dragging = false;
              cardEl.classList.remove("sp-dragging-src");
              if (ghost) {
                ghost.remove();
                ghost = null;
              }
              if (!moved) {
                selectedCardId = cid;
                cardEl.classList.add("sp-card-selected");
                showFb(true, "👆 Con đã chọn thẻ! Giờ chạm trực tiếp vào đúng vị trí trên bức tranh để đặt vào nhé!");
                return;
              }
              evaluateDropAtClientXY(e.clientX, e.clientY);
            };

            cardEl.addEventListener("pointerup", endDrag);
            cardEl.addEventListener("pointercancel", endDrag);
          }
        });
      }

      // ---- MODE: Recorder + SpeechRecognition + Auto-Grade -> Reveal Sample ----
      const recBtn = container.querySelector("#sp-rec-btn");
      const spokenChk = container.querySelector("#sp-spoken-chk");
      const liveBox = container.querySelector("#sp-live-transcript");
      const typeInp = container.querySelector("#sp-type-answer");
      const typeGradeBtn = container.querySelector("#sp-type-grade-btn");

      function finalizeGrade(transcriptText) {
        const res = evaluateSpokenAnswer(step, transcriptText);
        sp.graded[step.id] = res;
        sp.doneMap[step.id] = true;
        playChime(res.status === "ok");
        save();
        draw();
      }

      if (spokenChk) {
        spokenChk.onchange = () => {
          sp.doneMap[step.id] = spokenChk.checked;
          save();
        };
      }

      if (typeGradeBtn && typeInp) {
        const runTypeGrade = () => {
          const txt = typeInp.value.trim();
          if (!txt) {
            alert("Con hãy gõ câu trả lời tiếng Anh của mình trước khi bấm Chấm nhé!");
            return;
          }
          finalizeGrade(txt);
        };
        typeGradeBtn.onclick = runTypeGrade;
        typeInp.addEventListener("keydown", e => {
          if (e.key === "Enter") { e.preventDefault(); runTypeGrade(); }
        });
      }

      if (recBtn) {
        recBtn.onclick = async () => {
          if (activeRecordingId === step.id) {
            // Stop both MediaRecorder & SpeechRecognition -> auto-grade!
            window.SpeechService.stopRecording();
            stopRecognition();
            activeRecordingId = null;
            recBtn.textContent = "🔴 Thu âm lại";
            recBtn.classList.remove("recording-pulse");
            finalizeGrade(liveTranscript);
            return;
          }

          window.SpeechService.stopAllAudio();
          if (activeRecordingId) window.SpeechService.stopRecording();
          stopRecognition();
          liveTranscript = "";

          // Start SpeechRecognition if browser supports it
          if (SpeechRecAPI) {
            try {
              const rec = new SpeechRecAPI();
              rec.lang = "en-GB";
              rec.interimResults = true;
              rec.continuous = true;
              rec.onresult = ev => {
                let txt = "";
                for (let i = 0; i < ev.results.length; i++) {
                  txt += ev.results[i][0].transcript + " ";
                }
                liveTranscript = txt.trim();
                if (liveBox) {
                  liveBox.classList.remove("hidden");
                  liveBox.innerHTML = `🎙️ <b>Đang nghe con nói:</b> “${escapeHtml(liveTranscript)}”`;
                }
              };
              rec.onerror = err => {
                console.warn("SpeechRecognition warning:", err.error);
              };
              rec.start();
              activeRecognition = rec;
            } catch (e) {
              console.warn("SpeechRecognition init error:", e);
            }
          }

          const started = await window.SpeechService.startRecording(
            url => {
              state.speakingRecordings[step.id] = url;
              sp.doneMap[step.id] = true;
              save();
            },
            errMsg => {
              stopRecognition();
              alert(errMsg);
            }
          );

          if (started) {
            activeRecordingId = step.id;
            recBtn.textContent = "⏹ Dừng & Chấm điểm";
            recBtn.classList.add("recording-pulse");
            if (liveBox) {
              liveBox.classList.remove("hidden");
              liveBox.innerHTML = "🎙️ <b>Đang thu âm...</b> Con hãy nói câu trả lời bằng tiếng Anh, nói xong bấm <b>⏹ Dừng & Chấm điểm</b> nhé!";
            }
          }
        };
      }

      // ---- Navigation ----
      const prevBtn = container.querySelector("#sp-prev-btn");
      if (prevBtn) {
        prevBtn.onclick = () => {
          if (curIdx > 0) {
            setCurIdx(curIdx - 1);
            selectedCardId = null;
            save();
            draw();
          }
        };
      }
      const nextBtn = container.querySelector("#sp-next-btn");
      if (nextBtn) {
        nextBtn.onclick = () => {
          if (step.mode === "scene_intro" || step.mode === "closing") sp.doneMap[step.id] = true;
          if (curIdx < total - 1) {
            setCurIdx(curIdx + 1);
            selectedCardId = null;
            save();
            draw();
          }
        };
      }
      const finishBtn = container.querySelector("#sp-finish-btn");
      if (finishBtn) {
        finishBtn.onclick = () => {
          sp.doneMap[step.id] = true;
          const totalGradable = steps.filter(s => s.mode !== "scene_intro" && s.mode !== "closing").length;
          const doneGradable = steps.filter(s => s.mode !== "scene_intro" && s.mode !== "closing" && sp.doneMap[s.id]).length;
          if (partFilter > 0) {
            const resBox = container.querySelector("#sp-part-result");
            if (resBox) {
              const pctP = Math.round((doneGradable / Math.max(totalGradable, 1)) * 100);
              resBox.innerHTML = `<div class="single-part-score-box fb-ok" style="margin-top:12px;">🎉 <b>Hoàn thành Speaking Part ${partFilter}:</b> Con đã thực hành <b>${doneGradable}/${totalGradable}</b> câu (${pctP}%). Con có thể chọn Part khác phía trên để luyện tiếp!</div>`;
            }
            save();
            return;
          }
          if (callbacks && callbacks.onComplete) {
            callbacks.onComplete({ done: Math.max(doneGradable, 1), total: Math.max(totalGradable, 1) });
          }
        };
      }

      const spPartPrev = container.querySelector("#sp-part-prev");
      if (spPartPrev) {
        spPartPrev.onclick = () => {
          stopRecAndAudio();
          save();
          if (callbacks && callbacks.onSwitchPart) callbacks.onSwitchPart(Number(spPartPrev.dataset.targetPart));
        };
      }
      const spPartNext = container.querySelector("#sp-part-next");
      if (spPartNext) {
        spPartNext.onclick = () => {
          stopRecAndAudio();
          save();
          if (callbacks && callbacks.onSwitchPart) callbacks.onSwitchPart(Number(spPartNext.dataset.targetPart));
        };
      }
      const spPartSubmit = container.querySelector("#sp-part-submit");
      if (spPartSubmit) {
        spPartSubmit.onclick = () => {
          stopRecAndAudio();
          const gradableAll = allSteps.filter(s => s.mode !== "scene_intro" && s.mode !== "closing");
          const doneAll = gradableAll.filter(s => sp.doneMap[s.id]).length;
          save();
          if (callbacks && callbacks.onComplete) {
            callbacks.onComplete({ done: Math.max(doneAll, 1), total: Math.max(gradableAll.length, 1) });
          }
        };
      }
    }

    draw();
  }

  return { renderInteractive };
})();
