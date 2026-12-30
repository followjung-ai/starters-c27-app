/**
 * StartersUp (starters-up) — Luồng giao BTVN ?day=1 -> ?day=36
 * - Phần Luyện tập (mode=practice): Gọi trực tiếp renderer gốc của MockExam,
 *   lấy trọn vẹn đúng Part đang giao từ 4 đề khác nhau trong kho đề gốc
 *   (giữ nguyên 100% ảnh 2D, vị trí chấm nối trên vai, audio MP3 gốc, ảnh A/B/C).
 * - Phần Thi thật (mode=exam): Trỏ thẳng vào 1 đề Full 4 kỹ năng hoàn chỉnh
 *   (tự động bật ở mọi buổi cho Nhóm Thi, và các buổi chia hết cho 3 cho Nhóm Không Thi).
 */
window.DayRunner = (function () {
  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  function skillLabel(sk) {
    if (sk === "RW") return "📖 Reading & Writing";
    if (sk === "S") return "🎤 Speaking";
    return "🎧 Listening";
  }

  function resolvePracticeTests(plan) {
    const allTests = (window.MockExam && typeof window.MockExam.getAvailableTests === "function")
      ? window.MockExam.getAvailableTests()
      : [];
    if (!allTests.length) return [];

    const wantedIds = Array.isArray(plan.practiceTestIds) ? plan.practiceTestIds : [];
    const picked = [];
    const usedIds = new Set();

    wantedIds.forEach(id => {
      const found = allTests.find(t => t.id === id);
      if (found && !usedIds.has(found.id)) {
        picked.push(found);
        usedIds.add(found.id);
      }
    });

    // Đảm bảo luôn đủ 4 đề khác nhau từ kho đề gốc
    for (let i = 0; i < allTests.length && picked.length < 4; i++) {
      if (!usedIds.has(allTests[i].id)) {
        picked.push(allTests[i]);
        usedIds.add(allTests[i].id);
      }
    }
    return picked.slice(0, 4);
  }

  function resolveFullTest(plan, practiceTests) {
    const allTests = (window.MockExam && typeof window.MockExam.getAvailableTests === "function")
      ? window.MockExam.getAvailableTests()
      : [];
    if (!allTests.length) return null;
    const targetId = plan.fullTestId || plan.mockRef || "SUCCEED_T1";
    const found = allTests.find(t => t.id === targetId);
    if (found) return found;
    const used = new Set((practiceTests || []).map(t => t.id));
    return allTests.find(t => !used.has(t.id)) || allTests[0];
  }

  function launch(rootEl, opts) {
    const student = opts.student;
    const isReview = opts.mode === "review";
    const dayNum = Math.max(1, Math.min(36, Number(opts.dayNum) || 1));
    const dayKey = isReview ? `REVIEW_${student.Ma_HS}` : `DAY4T_${dayNum}`;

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
              Ma_HS: student.Ma_HS || "",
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

    const plan = (window.DAILY_PLAN_36 || []).find(d => d.day === dayNum) || window.DAILY_PLAN_36[0];
    const track = window.StorageService.getStudentTrack(student);
    const isExamTrack = track === "exam";
    const hasFullTest = isExamTrack || (dayNum % 3 === 0);

    const practiceTests = resolvePracticeTests(plan);
    const fullTest = resolveFullTest(plan, practiceTests);
    const practiceSkill = plan.practiceSkill || "L";
    const practiceParts = Array.isArray(plan.practiceParts) && plan.practiceParts.length ? plan.practiceParts : [1];
    const partText = `Part ${practiceParts.join("–")}`;

    const saved = window.StorageService.getDayProgress(dayKey) || {};
    const state = {
      practiceResults: saved.practiceResults || {}, // { [testId]: { correct, total, pct, shields } }
      practiceSubmitted: !!saved.practiceSubmitted,
      fullExamResult: saved.fullExamResult || null
    };

    function persist() {
      window.StorageService.saveDayProgress(dayKey, state);
    }

    async function savePracticeSummaryIfReady(force = false) {
      const doneList = practiceTests
        .map(t => state.practiceResults[t.id])
        .filter(Boolean);
      if (!doneList.length) return null;
      if (!force && doneList.length < practiceTests.length) return null;

      const sumCorrect = doneList.reduce((s, r) => s + Number(r.correct || 0), 0);
      const sumTotal = doneList.reduce((s, r) => s + Number(r.total || 0), 0);
      const avgPct = sumTotal > 0
        ? Math.round((sumCorrect / sumTotal) * 100)
        : Math.round(doneList.reduce((s, r) => s + Number(r.pct || 0), 0) / doneList.length);
      const stars = avgPct >= 90 ? 5 : avgPct >= 75 ? 4 : avgPct >= 60 ? 3 : avgPct >= 40 ? 2 : 1;

      window.StorageService.recordDailyChallengeDone();
      await window.StorageService.saveResult({
        Ma_Lop: student.Ma_Lop,
        Ma_HS: student.Ma_HS || "",
        Ten_HS: student.Ten_HS,
        Loai: "BTVN",
        Ten_Bai_Hoac_De: `Buổi ${dayNum} (4 đề ${skillLabel(practiceSkill).replace(/^[^\s]+\s/, "")} ${partText})`,
        Tong_Khien_Sao: stars,
        Phan_Tram: avgPct,
        Cac_Cau_Sai: ""
      });
      state.practiceSubmitted = true;
      persist();
      return { sumCorrect, sumTotal, avgPct };
    }

    function renderHub() {
      if (window.MockExam) window.MockExam.clearTimer();
      if (window.SpeechService) window.SpeechService.stopAllAudio();

      const doneCount = practiceTests.filter(t => !!state.practiceResults[t.id]).length;
      const doneList = practiceTests.map(t => state.practiceResults[t.id]).filter(Boolean);
      const totalC = doneList.reduce((s, r) => s + Number(r.correct || 0), 0);
      const totalQ = doneList.reduce((s, r) => s + Number(r.total || 0), 0);
      const currentPct = doneList.length
        ? (totalQ > 0 ? Math.round((totalC / totalQ) * 100) : Math.round(doneList.reduce((s, r) => s + Number(r.pct || 0), 0) / doneList.length))
        : 0;
      const racePts = window.LeaderboardService ? window.LeaderboardService.pctToRacePoints(currentPct) : 0;
      const raceBadge = window.LeaderboardService ? window.LeaderboardService.formatPointBadge(racePts, true) : `${racePts} điểm`;

      rootEl.innerHTML = `
        <div class="straight-shell">
          <div class="straight-topbar">
            <div class="straight-user">
              <b>🧒 ${escapeHtml(student.Ten_HS)}</b>
              ${isExamTrack
                ? `<span class="badge badge-gold">⭐ Nhóm Thi (4 đề Part + 1 Đề Full)</span>`
                : hasFullTest
                  ? `<span class="badge badge-accent">📘 Nhóm Không Thi • Chu kỳ 3 buổi (+ 1 Đề Full)</span>`
                  : `<span class="badge">📘 Nhóm Không Thi (4 đề Part)</span>`}
              <span class="muted">• Buổi ${dayNum}/36</span>
            </div>
            <button type="button" class="btn btn-outline btn-xs" id="day-exit-home">🏠 Về trang chủ</button>
          </div>

          <div class="card" style="margin-bottom:16px;">
            <div class="section-head" style="margin-bottom:10px;">
              <div>
                <h2 style="margin:0;">📚 BTVN Buổi ${dayNum}/36: ${escapeHtml(plan.comboLabel || plan.title)}</h2>
                <p class="muted" style="margin:4px 0 0;">
                  Giai đoạn: <b>${escapeHtml(plan.phase)}</b> • Nội dung: <b>${skillLabel(practiceSkill)} (${partText})</b> từ <b>4 đề gốc khác nhau</b> (đủ ảnh 2D, audio MP3 gốc &amp; đáp án A/B/C).
                </p>
              </div>
              <div class="badge ${doneCount === practiceTests.length ? "badge-done" : "badge-accent"}" style="font-size:0.9rem;">
                Tiến độ Luyện tập: ${doneCount}/${practiceTests.length} đề
              </div>
            </div>

            <div class="progress-bar" style="margin-bottom:14px;">
              <div class="progress-fill" style="width:${Math.round((doneCount / Math.max(1, practiceTests.length)) * 100)}%"></div>
            </div>

            <div class="cards-grid">
              ${practiceTests.map((t, idx) => {
                const res = state.practiceResults[t.id];
                return `
                  <div class="card" style="margin-bottom:0;border:2px solid ${res ? "#22c55e" : "#e2e8f0"};background:${res ? "#f0fdf4" : "#fff"};">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
                      <span class="badge ${res ? "badge-done" : "badge-accent"}">Đề ${idx + 1}/4 • ${partText}</span>
                      ${res ? `<span class="badge badge-done">✅ ${res.correct}/${res.total} (${res.pct}%)</span>` : `<span class="muted" style="font-size:0.82rem;">⏳ Chưa làm</span>`}
                    </div>
                    <h4 style="margin:4px 0 6px;">${escapeHtml(t.name)}</h4>
                    <div class="muted" style="font-size:0.84rem;margin-bottom:12px;">${skillLabel(practiceSkill)} • ${partText} (Chế độ Luyện tập)</div>
                    <button type="button" class="btn ${res ? "btn-outline" : "btn-primary"} btn-sm btn-open-practice" data-tid="${escapeHtml(t.id)}" data-idx="${idx + 1}">
                      ${res ? `↻ Làm lại Đề ${idx + 1}/4` : `▶ Bắt đầu Đề ${idx + 1}/4`}
                    </button>
                  </div>
                `;
              }).join("")}
            </div>

            ${doneCount > 0 ? `
              <div class="hw-box" style="margin-top:14px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
                <div>
                  <b>📊 Kết quả Luyện tập hiện tại (${doneCount}/${practiceTests.length} đề):</b>
                  Trung bình <b>${currentPct}%</b> → Điểm thi đua dự kiến: ${raceBadge}
                  ${state.practiceSubmitted ? `<span class="badge badge-done" style="margin-left:6px;">✅ Đã ghi nhận vào BXH</span>` : ""}
                </div>
                <button type="button" class="btn btn-success btn-sm" id="day-submit-practice">
                  🏅 ${state.practiceSubmitted ? "Cập nhật điểm vào BXH" : "Nộp kết quả Luyện tập vào BXH"}
                </button>
              </div>
            ` : ""}
          </div>

          ${hasFullTest && fullTest ? `
            <div class="card" style="border:2px solid #f59e0b;background:#fffbeb;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
                <div>
                  <div class="badge badge-gold" style="margin-bottom:6px;">⭐ PHẦN THI THẬT (mode=exam) • 1 ĐỀ FULL 4 KỸ NĂNG</div>
                  <h3 style="margin:0 0 6px;">${escapeHtml(fullTest.name)}</h3>
                  <p class="muted" style="margin:0 0 8px;">
                    ${isExamTrack
                      ? "Học viên Nhóm Thi (exam) được tự động giao kèm 1 Đề Full 4 kỹ năng ở tất cả các buổi."
                      : `Buổi ${dayNum} nằm trong chu kỳ 3 buổi nên Nhóm Không Thi (regular) được giao kèm 1 Đề Full 4 kỹ năng.`}
                    <br>⚠️ Lưu ý: Chế độ <code>mode=exam</code> chỉ tính điểm BXH theo <b>lần nộp đầu tiên</b> (≥90%: +10đ, 70–89%: +5đ, 50–69%: 0đ, &lt;50%: -3đ).
                  </p>
                  ${state.fullExamResult
                    ? `<div class="fb-ok" style="margin-bottom:10px;">✅ Con đã hoàn thành Đề Full: <b>${state.fullExamResult.correct}/${state.fullExamResult.total} câu (${state.fullExamResult.pct}%)</b> • ${state.fullExamResult.shields}/15 khiên!</div>`
                    : ""}
                </div>
                <button type="button" class="btn btn-primary btn-lg" id="day-open-full-exam">
                  🚀 ${state.fullExamResult ? "Xem / Làm lại Đề Full" : "Vào làm Đề Full 4 kỹ năng (mode=exam)"}
                </button>
              </div>
            </div>
          ` : ""}
        </div>
      `;

      rootEl.querySelector("#day-exit-home").onclick = () => {
        if (opts.onExit) opts.onExit();
      };

      rootEl.querySelectorAll(".btn-open-practice").forEach(btn => {
        btn.onclick = () => {
          const tid = btn.dataset.tid;
          const idx = btn.dataset.idx;
          const testObj = practiceTests.find(t => t.id === tid);
          if (!testObj) return;
          window.MockExam.startExamSession(rootEl, testObj, practiceSkill, "practice", {
            lockedParts: practiceParts,
            hideNavSync: true,
            draftKey: `starters_day${dayNum}_p_${testObj.id}`,
            backLabel: `← Về BTVN Buổi ${dayNum}`,
            headerTitle: `BTVN Buổi ${dayNum} • Đề ${idx}/4: ${testObj.name}`,
            onPartCompleted: async res => {
              state.practiceResults[testObj.id] = {
                correct: res.correct,
                total: res.total,
                pct: res.pct,
                shields: res.shields
              };
              persist();
              const allDone = practiceTests.every(t => !!state.practiceResults[t.id]);
              if (allDone) {
                await savePracticeSummaryIfReady(true);
              }
            },
            onExit: () => renderHub()
          });
        };
      });

      const subBtn = rootEl.querySelector("#day-submit-practice");
      if (subBtn) {
        subBtn.onclick = async () => {
          const savedRes = await savePracticeSummaryIfReady(true);
          if (savedRes) {
            alert(`✅ Đã ghi nhận kết quả BTVN Buổi ${dayNum} (${savedRes.avgPct}%) vào Bảng thi đua ${isExamTrack ? "Nhóm Thi" : "Nhóm Không Thi"}!`);
            renderHub();
          }
        };
      }

      const fullBtn = rootEl.querySelector("#day-open-full-exam");
      if (fullBtn && fullTest) {
        fullBtn.onclick = () => {
          window.MockExam.startExamSession(rootEl, fullTest, "L", "exam", {
            hideNavSync: true,
            backLabel: `← Về BTVN Buổi ${dayNum}`,
            headerTitle: `⭐ Thi thật Buổi ${dayNum} • ${fullTest.name}`,
            onExamCompleted: res => {
              state.fullExamResult = res;
              persist();
            },
            onExit: () => renderHub()
          });
        };
      }
    }

    renderHub();
  }

  return { launch };
})();
