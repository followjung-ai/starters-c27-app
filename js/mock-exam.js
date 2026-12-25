/**
 * Phòng thi ảo 4 kỹ năng – Chuẩn 15 Khiên Cambridge Pre A1 Starters
 * - Hỗ trợ chế độ Thi thật (có đồng hồ đếm ngược, nghe tối đa 2 lần) & Luyện tập (tắt đồng hồ, chỉnh tốc độ 0.75x/1x)
 * - Listening (5 khiên), Reading & Writing (5 khiên), Speaking (5 khiên)
 * - Chứng chỉ kết quả + Xuất thẻ ảnh PNG đẹp để phụ huynh lưu/chụp màn hình
 */
window.MockExam = (function () {
  let timerInterval = null;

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
   * Gộp các đề mặc định (DEFAULT_MOCK_TESTS) với các đề thêm từ Sheet DE_THI_AO
   */
  function getAvailableTests() {
    const base = (window.DEFAULT_MOCK_TESTS || []).slice();
    const remoteRows = window.StorageService.getRemoteMockRows() || [];
    if (!remoteRows.length) return base;

    const grouped = {};
    remoteRows.forEach(r => {
      if (!r.ID_De) return;
      if (!grouped[r.ID_De]) {
        grouped[r.ID_De] = {
          id: r.ID_De,
          name: r.Ten_De || r.ID_De,
          subtitle: "Đề đồng bộ trực tiếp từ Google Sheets (DE_THI_AO)",
          badge: "Google Sheets",
          listening: { parts: [] },
          readingWriting: { parts: [] },
          speaking: { parts: [] }
        };
      }
      const t = grouped[r.ID_De];
      const skill = String(r.Ky_Nang || "").toUpperCase();
      const partNum = parseInt(String(r.Part || "1").replace(/\D/g, ""), 10) || 1;

      if (skill === "L") {
        let p = t.listening.parts.find(x => x.part === partNum);
        if (!p) {
          p = {
            part: partNum,
            title: `Part ${partNum}`,
            instruction: "Nghe audio và trả lời câu hỏi.",
            audioUrl: r.Audio_URL || "",
            image: r.Image_File || "",
            fallbackSpeech: r.Noi_Dung_Doc || "",
            questions: []
          };
          t.listening.parts.push(p);
        }
        const opts = [r.Dap_An_A, r.Dap_An_B, r.Dap_An_C].filter(Boolean);
        p.questions.push({
          id: `${r.ID_De}_L_${partNum}_${p.questions.length + 1}`,
          type: opts.length ? "mcq" : "input",
          prompt: r.Cau_Hoi,
          options: opts,
          answer: r.Dap_An_Dung,
          hintVi: r.Goi_Y_TV || ""
        });
      } else if (skill === "R&W" || skill === "RW") {
        let p = t.readingWriting.parts.find(x => x.part === partNum);
        if (!p) {
          p = {
            part: partNum,
            title: `Part ${partNum}`,
            instruction: "Đọc kỹ câu hỏi và trả lời.",
            image: r.Image_File || "",
            questions: []
          };
          t.readingWriting.parts.push(p);
        }
        const opts = [r.Dap_An_A, r.Dap_An_B, r.Dap_An_C].filter(Boolean);
        p.questions.push({
          id: `${r.ID_De}_RW_${partNum}_${p.questions.length + 1}`,
          type: opts.length ? "mcq" : "input",
          prompt: r.Cau_Hoi,
          options: opts,
          answer: r.Dap_An_Dung,
          hintVi: r.Goi_Y_TV || ""
        });
      } else if (skill === "S") {
        let p = t.speaking.parts.find(x => x.part === partNum);
        if (!p) {
          p = {
            part: partNum,
            title: `Part ${partNum}`,
            image: r.Image_File || "",
            prompts: []
          };
          t.speaking.parts.push(p);
        }
        p.prompts.push({
          id: `${r.ID_De}_S_${partNum}_${p.prompts.length + 1}`,
          questionHtml: r.Cau_Hoi,
          speechText: r.Noi_Dung_Doc || r.Cau_Hoi,
          hintVi: r.Goi_Y_TV || "",
          sampleAnswer: r.Dap_An_Dung || ""
        });
      }
    });

    Object.values(grouped).forEach(rt => {
      if (!base.some(b => b.id === rt.id)) {
        base.push(rt);
      }
    });
    return base;
  }

  function renderLobby(container, preselectTestId = null) {
    clearTimer();
    window.SpeechService.stopAllAudio();
    const tests = getAvailableTests();

    container.innerHTML = `
      <div class="section-head">
        <div>
          <h2>🎯 Phòng thi ảo 4 kỹ năng (Chuẩn 15 Khiên)</h2>
          <p class="muted">Mô phỏng chuẩn kỳ thi Cambridge Pre A1 Starters: Listening (5 khiên) • Reading & Writing (5 khiên) • Speaking (5 khiên).</p>
        </div>
      </div>

      <div class="card exam-mode-bar">
        <label class="toggle-label">
          <input type="checkbox" id="exam-timer-toggle" checked>
          <span>⏱️ <b>Bật chế độ Thi thật</b> (Có đồng hồ đếm ngược & giới hạn nghe tối đa 2 lần/phần). Tắt để luyện tập thoải mái, tua audio và chỉnh tốc độ 0.75x.</span>
        </label>
      </div>

      <div class="cards-grid">
        ${tests.map(t => `
          <div class="card test-card ${preselectTestId === t.id ? "highlight-card" : ""}">
            <div class="test-card-top">
              <span class="badge badge-accent">${t.badge || "Mock Test"}</span>
              <span class="muted">15 Khiên</span>
            </div>
            <h3>${t.name}</h3>
            <p class="muted">${t.subtitle || ""}</p>
            <div class="skill-pills">
              <span>🎧 Listening (${t.listening.parts.length} parts)</span>
              <span>📖 R&W (${t.readingWriting.parts.length} parts)</span>
              <span>🎤 Speaking (${t.speaking.parts.length} parts)</span>
            </div>
            <button type="button" class="btn btn-primary btn-block start-test-btn" data-id="${t.id}">🚀 Vào phòng thi</button>
          </div>
        `).join("")}
      </div>
    `;

    container.querySelectorAll(".start-test-btn").forEach(btn => {
      btn.onclick = () => {
        const isExamMode = container.querySelector("#exam-timer-toggle").checked;
        const test = tests.find(x => x.id === btn.dataset.id);
        if (test) startExamSession(container, test, isExamMode);
      };
    });
  }

  function startExamSession(container, test, isExamMode) {
    const state = {
      test,
      isExamMode,
      activeSkill: "L", // L -> RW -> S -> CERT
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
      if (!state.isExamMode) return;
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
      container.innerHTML = `
        <div class="exam-topbar">
          <div>
            <strong>${test.name}</strong>
            <div class="muted">${isExamMode ? "🔥 Chế độ Thi thật (tối đa 2 lượt nghe)" : "🌿 Chế độ Luyện tập (không giới hạn thời gian)"}</div>
          </div>
          <div class="exam-topbar-right">
            ${isExamMode ? `<div class="clock-pill">⏱️ <span id="exam-clock">${formatClock(state.remainingSec)}</span></div>` : ""}
            <button type="button" class="btn btn-outline btn-sm" id="exam-exit">Thoát phòng thi</button>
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
        if (confirm("Con muốn thoát phòng thi ảo? Kết quả chưa nộp sẽ không được lưu.")) {
          renderLobby(container);
        }
      };
    }

    // ---- 1. LISTENING ----
    function renderListening() {
      state.activeSkill = "L";
      startCountdown(window.APP_CONFIG.EXAM_TIMERS.L);

      const partsHtml = test.listening.parts.map(p => {
        const imgs = p.images || (p.image ? [p.image] : []);
        return `
          <div class="card exam-part-card">
            <h3>🎧 ${p.title}</h3>
            <p class="muted">${p.instruction || ""}</p>
            <div class="audio-slot" id="audio-slot-${p.part}"></div>
            ${imgs.length ? `<div class="exam-images">${imgs.map(src => `<img src="${src}" alt="Listening Part ${p.part}" class="exam-img" onclick="window.openImageZoom('${src}')">`).join("")}</div>` : ""}
            <div class="exam-questions">
              ${p.questions.map(q => renderExamQuestion(q, "L", state.answersL[q.id])).join("")}
            </div>
          </div>
        `;
      }).join("");

      renderShell(`
        ${partsHtml}
        <div class="exam-footer-actions">
          <button type="button" class="btn btn-primary btn-lg" id="submit-L">Nộp phần Listening & Sang Reading & Writing →</button>
        </div>
      `);

      // Mount audio players
      test.listening.parts.forEach(p => {
        const slot = container.querySelector(`#audio-slot-${p.part}`);
        if (slot) {
          window.SpeechService.mountAudioPlayer(slot, {
            audioUrl: p.audioUrl,
            fallbackSpeech: p.fallbackSpeech,
            isExamMode: state.isExamMode
          });
        }
      });

      bindQuestionInputs(container, state.answersL);

      container.querySelector("#submit-L").onclick = () => {
        window.SpeechService.stopAllAudio();
        const res = gradeParts(test.listening.parts, state.answersL, "Listening");
        state.scoreL = res;
        state.wrongItems.push(...res.wrongs);
        renderRW();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    }

    // ---- 2. READING & WRITING ----
    function renderRW() {
      state.activeSkill = "RW";
      startCountdown(window.APP_CONFIG.EXAM_TIMERS.RW);

      const partsHtml = test.readingWriting.parts.map(p => {
        const imgs = p.images || (p.image ? [p.image] : []);
        return `
          <div class="card exam-part-card">
            <h3>📖 ${p.title}</h3>
            <p class="muted">${p.instruction || ""}</p>
            ${imgs.length ? `<div class="exam-images">${imgs.map(src => `<img src="${src}" alt="R&W Part ${p.part}" class="exam-img" onclick="window.openImageZoom('${src}')">`).join("")}</div>` : ""}
            ${p.wordBank ? `<div class="word-bank"><b>Kho từ:</b> ${p.wordBank.map(w => `<span class="wb-chip">${w}</span>`).join("")}</div>` : ""}
            ${p.passage ? `<div class="passage-box">${p.passage}</div>` : ""}
            <div class="exam-questions">
              ${p.questions.map(q => renderExamQuestion(q, "RW", state.answersRW[q.id])).join("")}
            </div>
          </div>
        `;
      }).join("");

      renderShell(`
        ${partsHtml}
        <div class="exam-footer-actions">
          <button type="button" class="btn btn-primary btn-lg" id="submit-RW">Nộp Reading & Writing & Sang Speaking →</button>
        </div>
      `);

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
            <h3>🎤 ${p.title}</h3>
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
        chk.onchange = () => {
          state.speakingDone[chk.dataset.pid] = chk.checked;
        };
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
          if (recordingPid) {
            window.SpeechService.stopRecording();
          }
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

    // ---- 4. CERTIFICATE (15 SHIELDS) ----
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
      else if (totalShields >= 8) comment = "Làm tốt lắm! Con hãy luyện thêm kỹ năng còn ít khiên hơn để bứt phá nhé!";

      const user = window.StorageService.getUser() || { Ma_Lop: "C27", Ten_HS: "Học sinh" };

      // Lưu kết quả về LocalStorage + Google Sheets KET_QUA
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
              <div class="cs-num"><b>${sL}/5</b> khiên (${state.scoreL.correct}/${state.scoreL.total} câu)</div>
            </div>
            <div class="cert-skill-box">
              <div class="cs-label">📖 Reading & Writing</div>
              <div class="cs-shields">${"🛡️".repeat(sRW)}${"▫️".repeat(5 - sRW)}</div>
              <div class="cs-num"><b>${sRW}/5</b> khiên (${state.scoreRW.correct}/${state.scoreRW.total} câu)</div>
            </div>
            <div class="cert-skill-box">
              <div class="cs-label">🎤 Speaking</div>
              <div class="cs-shields">${"🛡️".repeat(sS)}${"▫️".repeat(5 - sS)}</div>
              <div class="cs-num"><b>${sS}/5</b> khiên (${state.scoreS.correct}/${state.scoreS.total} mục)</div>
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
          <canvas id="cert-canvas" class="hidden" width="1080" height="720"></canvas>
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
          student: user.Ten_HS,
          className: user.Ma_Lop,
          testName: test.name,
          sL, sRW, sS, totalShields, avgPct, comment
        });
      };
    }

    renderListening();
  }

  function renderExamQuestion(q, skill, currentVal) {
    const val = currentVal || "";
    if (q.type === "tickcross") {
      return `
        <div class="eq-item">
          <div class="eq-prompt">${formatBold(q.prompt)}</div>
          <div class="eq-toggle-row">
            <button type="button" class="eq-choice-btn ${val === "tick" ? "selected" : ""}" data-qid="${q.id}" data-val="tick">✓ Đúng (Tick)</button>
            <button type="button" class="eq-choice-btn ${val === "cross" ? "selected" : ""}" data-qid="${q.id}" data-val="cross">✗ Sai (Cross)</button>
          </div>
        </div>`;
    }
    if (q.type === "yesno") {
      return `
        <div class="eq-item">
          <div class="eq-prompt">${formatBold(q.prompt)}</div>
          <div class="eq-toggle-row">
            <button type="button" class="eq-choice-btn ${val === "yes" ? "selected" : ""}" data-qid="${q.id}" data-val="yes">YES</button>
            <button type="button" class="eq-choice-btn ${val === "no" ? "selected" : ""}" data-qid="${q.id}" data-val="no">NO</button>
          </div>
        </div>`;
    }
    if (q.type === "select") {
      return `
        <div class="eq-item">
          <div class="eq-prompt">${formatBold(q.prompt)}</div>
          <select class="text-input eq-select" data-qid="${q.id}">
            <option value="">-- Chọn từ trong kho --</option>
            ${(q.options || []).map(o => `<option value="${escapeAttr(o)}" ${val === o ? "selected" : ""}>${escapeHtml(o)}</option>`).join("")}
          </select>
        </div>`;
    }
    if (q.type === "input") {
      return `
        <div class="eq-item">
          <div class="eq-prompt">${formatBold(q.prompt)}</div>
          <input type="text" class="text-input eq-input" data-qid="${q.id}" value="${escapeAttr(val)}" placeholder="Gõ đáp án..." autocomplete="off">
        </div>`;
    }
    // Default MCQ (A/B/C)
    return `
      <div class="eq-item">
        <div class="eq-prompt">${formatBold(q.prompt)}</div>
        <div class="eq-options-col">
          ${(q.options || []).map((opt, idx) => {
            const letter = ["A", "B", "C", "D"][idx] || opt;
            return `<button type="button" class="eq-choice-btn ${val === letter ? "selected" : ""}" data-qid="${q.id}" data-val="${letter}">${escapeHtml(opt)}</button>`;
          }).join("")}
        </div>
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
        const accepted = [q.answer, ...(q.altAnswers || [])].map(norm);
        if (userAns && accepted.includes(userAns)) {
          correct++;
        } else {
          wrongs.push(`[${label} P${p.part}] ${q.prompt.replace(/\*\*/g, "")} → Đáp án: ${q.answer}`);
          // Lưu từ ngắn (Part 3 / Part 5 / Part 2) vào Hộp từ hay quên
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

    // Gradient background
    const grad = ctx.createLinearGradient(0, 0, 1080, 720);
    grad.addColorStop(0, "#1e3a8a");
    grad.addColorStop(0.5, "#3b82f6");
    grad.addColorStop(1, "#0ea5e9");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 720);

    // Inner white certificate card
    ctx.fillStyle = "#ffffff";
    roundRect(ctx, 48, 48, 984, 624, 28);
    ctx.fill();

    // Gold border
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

    // 3 Skill boxes
    const skills = [
      { label: "Listening", val: data.sL, x: 220 },
      { label: "Reading & Writing", val: data.sRW, x: 540 },
      { label: "Speaking", val: data.sS, x: 860 }
    ];
    skills.forEach(sk => {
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

    // Total bar
    ctx.fillStyle = "#fef3c7";
    roundRect(ctx, 180, 490, 720, 74, 16);
    ctx.fill();
    ctx.fillStyle = "#b45309";
    ctx.font = "bold 34px sans-serif";
    ctx.fillText(`TỔNG: ${data.totalShields} / 15 KHIÊN  (${data.avgPct}%)`, 540, 538);

    // Comment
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
  function escapeAttr(s) {
    return escapeHtml(s);
  }

  return {
    getAvailableTests,
    renderLobby,
    clearTimer
  };
})();
