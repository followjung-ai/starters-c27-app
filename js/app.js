/**
 * Main App Controller – Lộ trình ôn tập & Phòng thi ảo – Starters
 */
(function () {
  let currentTab = "roadmap";
  let activeStageFilter = 0; // 0 = Tất cả 4 Chặng
  let activePriorityFilter = "all"; // all | p1 | p2 | p3
  let activeMockTestId = "";
  let activeMockSkill = "L";
  let activeMockMode = "practice";
  const NAV_STORAGE_KEY = "starters_nav_state_v1";

  const urlParams = new URLSearchParams(window.location.search);
  const urlDayNum = parseInt(urlParams.get("day"), 10) || 0;
  const urlIsReview = urlParams.get("review") === "1";
  const urlStudentId = urlParams.get("hs") || "";

  // Lưu & khôi phục trạng thái màn hình hiện tại qua URL hash + localStorage (chống văng về trang chủ khi F5)
  function readSavedNavState() {
    const hash = (window.location.hash || "").replace(/^#/, "");
    if (hash) {
      const hp = new URLSearchParams(hash);
      const tab = hp.get("tab");
      if (tab) {
        return {
          tab,
          testId: hp.get("test") || "",
          mode: hp.get("mode") || "practice",
          skill: hp.get("skill") || "L"
        };
      }
    }
    try {
      const saved = JSON.parse(localStorage.getItem(NAV_STORAGE_KEY) || "null");
      if (saved && saved.tab) return saved;
    } catch {}
    return { tab: "roadmap", testId: "", mode: "practice", skill: "L" };
  }

  function isTeacherSession(user) {
    if (!user) return false;
    return user.role === "teacher" || String(user.Ma_HS || "").toUpperCase() === "TEACHER";
  }

  function setNavState(next, opts = {}) {
    const validTabs = ["roadmap", "vocab", "mock", "leaderboard", "teacher"];
    let nextTab = (next && next.tab && validTabs.includes(next.tab)) ? next.tab : (currentTab || "roadmap");
    if (nextTab === "teacher" && !isTeacherSession(window.StorageService.getUser())) {
      nextTab = "roadmap";
    }
    const merged = {
      tab: nextTab,
      testId: next && next.testId !== undefined ? next.testId : activeMockTestId,
      mode: next && next.mode !== undefined ? (next.mode === "exam" ? "exam" : "practice") : activeMockMode,
      skill: next && next.skill !== undefined ? next.skill : activeMockSkill
    };
    currentTab = merged.tab;
    activeMockTestId = merged.testId;
    activeMockMode = merged.mode || "practice";
    activeMockSkill = merged.skill || "L";
    try { localStorage.setItem(NAV_STORAGE_KEY, JSON.stringify(merged)); } catch {}

    const hp = new URLSearchParams();
    hp.set("tab", merged.tab);
    if (merged.tab === "mock" && merged.testId) {
      hp.set("test", merged.testId);
      hp.set("mode", merged.mode || "practice");
      hp.set("skill", merged.skill || "L");
    }
    const newHash = "#" + hp.toString();
    try {
      if (window.location.hash !== newHash) {
        const nextUrl = window.location.pathname + window.location.search + newHash;
        if (opts && opts.replace) {
          history.replaceState(merged, "", nextUrl);
        } else {
          history.pushState(merged, "", nextUrl);
        }
      }
    } catch {}
  }

  window.AppNav = { setNavState, readSavedNavState };

  const $ = sel => document.querySelector(sel);

  // Phóng to ảnh đề thi khi bấm vào
  window.openImageZoom = function (src) {
    const modal = $("#img-zoom-modal");
    const img = $("#img-zoom-target");
    if (!modal || !img) return;
    img.src = src;
    modal.classList.remove("hidden");
  };

  async function init() {
    // Chặn toàn bộ hành vi submit form hoặc click <a href="#"> gây reload trang mất trạng thái
    document.addEventListener("submit", e => { e.preventDefault(); }, true);
    document.addEventListener("click", e => {
      const a = e.target && e.target.closest ? e.target.closest("a") : null;
      if (a) {
        const href = (a.getAttribute("href") || "").trim();
        if (href === "#" || href === "") e.preventDefault();
      }
    }, true);

    // Đồng bộ nút Back / Forward của trình duyệt (popstate + hashchange)
    function handleBrowserNav() {
      try {
        const raw = (window.location.hash || "").replace(/^#/, "");
        const hp = new URLSearchParams(raw);
        let tab = hp.get("tab");
        const validTabs = ["roadmap", "vocab", "mock", "leaderboard", "teacher"];
        if (!tab || !validTabs.includes(tab)) {
          setNavState({ tab: currentTab || "roadmap" }, { replace: true });
          return;
        }
        if (tab === "teacher" && !isTeacherSession(window.StorageService.getUser())) {
          tab = "roadmap";
          setNavState({ tab: "roadmap", testId: "", skill: "L" }, { replace: true });
        }
        const testId = hp.get("test") || "";
        const mode = hp.get("mode") === "exam" ? "exam" : "practice";
        const skill = hp.get("skill") || "L";
        const changed = (tab !== currentTab) || (tab === "mock" && (testId !== activeMockTestId || mode !== activeMockMode || skill !== activeMockSkill));
        if (changed) {
          if (window.MockExam) {
            window.MockExam.clearTimer();
            if (tab !== "mock" || !testId) window.MockExam.setExamFocusMode(false);
          }
          if (window.SpeechService) window.SpeechService.stopAllAudio();
          currentTab = tab;
          activeMockTestId = testId;
          activeMockMode = mode;
          activeMockSkill = skill;
          try { localStorage.setItem(NAV_STORAGE_KEY, JSON.stringify({ tab, testId, mode, skill })); } catch {}
          if (window.StorageService.getUser()) renderAppShell();
        }
      } catch (err) {
        console.warn("browser nav guard:", err);
      }
    }
    window.addEventListener("popstate", handleBrowserNav);
    window.addEventListener("hashchange", handleBrowserNav);

    // Đóng modal zoom
    const zoomModal = $("#img-zoom-modal");
    if (zoomModal) {
      zoomModal.onclick = () => zoomModal.classList.add("hidden");
    }

    // Thử đồng bộ nền từ Google Sheets (KHÔNG ghi đè màn hình nếu đang làm bài hoặc đang ở Chế độ Giáo viên!)
    if (window.StorageService.getGasUrl()) {
      window.StorageService.syncFromGas()
        .then(res => {
          if (!res || !res.ok) return;
          const activeEl = document.activeElement;
          const isTyping = activeEl && /^(INPUT|TEXTAREA|SELECT)$/i.test(activeEl.tagName);
          const isBusyView = currentTab === "teacher" || currentTab === "mock" || currentTab === "vocab" || !!document.querySelector(".exam-topbar, .exercise-card, .flashcard-scene");
          if (!isTyping && !isBusyView && window.StorageService.getUser()) {
            refreshCurrentView();
          }
        })
        .catch(err => console.warn("Background GAS sync skipped:", err));
    }

    // Nếu mở link ôn bù riêng (?review=1&hs=...) -> tự chọn đúng học sinh và vào thẳng 1 đường thẳng
    if (urlIsReview && urlStudentId) {
      const allStus = window.StorageService.getStudents();
      const found = allStus.find(s => s.Ma_HS === urlStudentId);
      if (found) {
        window.StorageService.setUser(found);
        window.DayRunner.launch($("#app-root"), {
          mode: "review",
          student: found,
          onExit: () => { window.location.href = window.location.pathname; }
        });
        return;
      }
    }

    const user = window.StorageService.getUser();
    if (!user) {
      renderLoginScreen();
    } else if (urlDayNum > 0 && window.DayRunner) {
      // Nếu đã đăng nhập mà bấm F5 trên link ?day=X -> giữ nguyên đúng bài Ngày X (tự hiện Làm tiếp)
      window.DayRunner.launch($("#app-root"), {
        mode: "day",
        dayNum: urlDayNum,
        student: user,
        onExit: () => { window.location.href = window.location.pathname; }
      });
    } else {
      // Khôi phục đúng tab / đề thi ảo đang đứng trước khi F5
      const nav = readSavedNavState();
      currentTab = nav.tab || "roadmap";
      if (currentTab === "teacher" && !isTeacherSession(user)) {
        currentTab = "roadmap";
        setNavState({ tab: "roadmap", testId: "", skill: "L" }, { replace: true });
      }
      activeMockTestId = nav.testId || "";
      activeMockMode = nav.mode === "exam" ? "exam" : "practice";
      activeMockSkill = nav.skill || "L";
      renderAppShell();
    }
  }

  function renderLoginScreen() {
    const classes = window.StorageService.getClasses();
    const pinRequired = window.StorageService.isPinEnabled();
    let selectedClass = classes[0] ? classes[0].Ma_Lop : "C27";
    let selectedStudentId = "";

    function drawLogin() {
      const students = window.StorageService.getStudents(selectedClass);
      if (students.length && !students.some(s => s.Ma_HS === selectedStudentId)) {
        selectedStudentId = students[0].Ma_HS;
      } else if (!students.length) {
        selectedStudentId = "";
      }

      $("#app-root").innerHTML = `
        <div class="login-wrap">
          <div class="card login-card login-card-wide">
            <div class="brand-badge">🌟 STARTERSUP (starters-up) • CAMBRIDGE PRE A1 STARTERS</div>
            <h1>StartersUp</h1>
            <p class="muted">Con chọn <b>Lớp</b> rồi bấm đúng <b>Tên của mình</b> trong danh sách để vào học nhé!</p>

            <div class="form-group">
              <label for="login-class">🏫 Bước 1: Chọn Lớp học</label>
              <select id="login-class" class="text-input full-w">
                ${classes.map(c => `<option value="${escapeHtml(c.Ma_Lop)}" ${c.Ma_Lop === selectedClass ? "selected" : ""}>${escapeHtml(c.Ten_Lop)} (Buổi hiện tại: Buổi ${c.Buoi_Hien_Tai})</option>`).join("")}
              </select>
            </div>

            <div class="form-group">
              <label for="login-student-select">🧒 Bước 2: Chọn đúng Tên của con (${students.length} học sinh)</label>
              ${students.length === 0 ? `
                <div class="fb-err">Lớp này chưa có danh sách học sinh. Cô giáo vui lòng vào <b>Chế độ Giáo viên</b> để thêm danh sách học sinh nhé!</div>
              ` : `
                <select id="login-student-select" class="text-input full-w" style="margin-bottom:10px;">
                  ${students.map(s => `<option value="${escapeHtml(s.Ma_HS)}" ${s.Ma_HS === selectedStudentId ? "selected" : ""}>${escapeHtml(s.Ten_HS)} (${escapeHtml(s.Ten_Dang_Nhap_Ngan)})</option>`).join("")}
                </select>
                <div class="student-cards-grid">
                  ${students.map(s => `
                    <button type="button" class="stu-name-card ${s.Ma_HS === selectedStudentId ? "selected" : ""}" data-id="${escapeHtml(s.Ma_HS)}">
                      <span class="stu-avatar">🎒</span>
                      <span class="stu-short">${escapeHtml(s.Ten_Dang_Nhap_Ngan || s.Ten_HS)}</span>
                      <span class="stu-full">${escapeHtml(s.Ten_HS)}</span>
                    </button>
                  `).join("")}
                </div>
              `}
            </div>

            ${pinRequired && students.length ? `
              <div class="form-group">
                <label for="login-pin">🔐 Bước 3: Nhập mã PIN 4 số của con</label>
                <input type="password" id="login-pin" class="text-input full-w" inputmode="numeric" maxlength="4" placeholder="Nhập 4 chữ số PIN...">
              </div>
            ` : ""}

            <button type="button" class="btn btn-primary btn-lg btn-block" id="btn-enter-app" ${students.length === 0 ? "disabled" : ""}>🚀 Bắt đầu học ngay</button>

            <div class="login-footer">
              <button type="button" class="btn-link" id="btn-teacher-direct">👩‍🏫 Vào chế độ Giáo viên</button>
            </div>
          </div>
        </div>
      `;

      $("#login-class").onchange = e => {
        selectedClass = e.target.value;
        selectedStudentId = "";
        drawLogin();
      };

      const sel = $("#login-student-select");
      if (sel) {
        sel.onchange = e => {
          selectedStudentId = e.target.value;
          document.querySelectorAll(".stu-name-card").forEach(card => {
            card.classList.toggle("selected", card.dataset.id === selectedStudentId);
          });
        };
      }

      document.querySelectorAll(".stu-name-card").forEach(card => {
        card.onclick = () => {
          selectedStudentId = card.dataset.id;
          if (sel) sel.value = selectedStudentId;
          document.querySelectorAll(".stu-name-card").forEach(c => c.classList.remove("selected"));
          card.classList.add("selected");
        };
      });

      const enter = () => {
        const st = students.find(s => s.Ma_HS === selectedStudentId);
        if (!st) {
          alert("Con hãy chọn đúng tên của mình trong danh sách nhé!");
          return;
        }
        if (pinRequired) {
          const enteredPin = ($("#login-pin")?.value || "").trim();
          const expectedPin = window.StorageService.extractStudentPin(st);
          if (enteredPin !== expectedPin) {
            alert("❌ Mã PIN 4 số chưa đúng! Con kiểm tra lại hoặc hỏi cô giáo nhé.");
            $("#login-pin")?.focus();
            return;
          }
        }
        if (window.TeacherPanel && typeof window.TeacherPanel.lock === "function") {
          window.TeacherPanel.lock();
        }
        window.StorageService.setUser({
          role: "student",
          Ma_Lop: st.Ma_Lop,
          Ma_HS: st.Ma_HS,
          Ten_HS: st.Ten_HS,
          Ten_Dang_Nhap_Ngan: st.Ten_Dang_Nhap_Ngan,
          Trinh_Do: st.Trinh_Do || "Trung_Binh",
          Dang_Ky_Thi: st.Dang_Ky_Thi || (st.track === "exam" || st.is_exam_student ? "CO" : "KHONG"),
          track: window.StorageService.getStudentTrack(st),
          is_exam_student: window.StorageService.getStudentTrack(st) === "exam"
        });
        if (urlDayNum > 0 && window.DayRunner) {
          window.DayRunner.launch($("#app-root"), {
            mode: "day",
            dayNum: urlDayNum,
            student: st,
            onExit: () => { window.location.href = window.location.pathname; }
          });
          return;
        }
        setNavState({ tab: "roadmap", testId: "", skill: "L" });
        renderAppShell();
      };

      $("#btn-enter-app").onclick = enter;
      if ($("#login-pin")) {
        $("#login-pin").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); enter(); } });
      }
      $("#btn-teacher-direct").onclick = () => {
        window.StorageService.setUser({ role: "teacher", Ma_Lop: classes[0]?.Ma_Lop || "C27", Ma_HS: "TEACHER", Ten_HS: "Giáo viên" });
        setNavState({ tab: "teacher", testId: "", skill: "L" });
        renderAppShell();
      };
    }

    drawLogin();
  }

  function renderAppShell() {
    const user = window.StorageService.getUser();
    const classes = window.StorageService.getClasses();
    const cls = classes.find(c => c.Ma_Lop === user.Ma_Lop) || classes[0];
    const mistakeCount = window.StorageService.getMistakes().length;

    $("#app-root").innerHTML = `
      <header class="app-header">
        <div class="header-left">
          <div class="logo-title">⭐ StartersUp <span>starters-up</span></div>
          <div class="user-pill">
            <span>🧒 <b>${escapeHtml(user.Ten_HS)}</b></span>
            <span class="dot">•</span>
            <span>🏫 ${escapeHtml(cls ? cls.Ten_Lop : user.Ma_Lop)} (Buổi ${cls ? cls.Buoi_Hien_Tai : 1})</span>
          </div>
        </div>
        <div class="header-right">
          <button type="button" class="btn btn-outline btn-xs" id="btn-switch-user">Đổi HS / Lớp</button>
        </div>
      </header>

      <nav class="app-nav">
        <button type="button" class="nav-btn ${currentTab === "roadmap" ? "active" : ""}" data-tab="roadmap">🗺️ Lộ trình 36 buổi</button>
        <button type="button" class="nav-btn ${currentTab === "vocab" ? "active" : ""}" data-tab="vocab">📚 Từ vựng & Ôn tập ${mistakeCount ? `<span class="nav-badge">${mistakeCount}</span>` : ""}</button>
        <button type="button" class="nav-btn ${currentTab === "mock" ? "active" : ""}" data-tab="mock">🎯 Phòng thi ảo</button>
        <button type="button" class="nav-btn ${currentTab === "leaderboard" ? "active" : ""}" data-tab="leaderboard">🏆 Thi đua tháng</button>
        ${isTeacherSession(user) ? `<button type="button" class="nav-btn ${currentTab === "teacher" ? "active" : ""}" data-tab="teacher">👩‍🏫 Giáo viên</button>` : ""}
      </nav>

      <main id="main-content" class="main-container"></main>

      <footer class="app-footer">
        <div><b>StartersUp</b> (<code>starters-up</code>) • Lớp <b>${escapeHtml(cls ? cls.Ten_Lop : "Starters C27")} (${escapeHtml(cls ? cls.Ma_Lop : "C27")})</b> • Lộ trình Ôn tập &amp; Phòng thi ảo Cambridge Pre A1 Starters</div>
      </footer>
    `;

    $("#btn-switch-user").onclick = () => {
      window.MockExam.clearTimer();
      window.MockExam.setExamFocusMode(false);
      window.SpeechService.stopAllAudio();
      window.StorageService.clearUser();
      renderLoginScreen();
    };

    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.onclick = () => {
        window.MockExam.clearTimer();
        window.MockExam.setExamFocusMode(false);
        window.SpeechService.stopAllAudio();
        setNavState({ tab: btn.dataset.tab, testId: "", skill: "L" });
        renderAppShell();
      };
    });

    refreshCurrentView();
  }

  function refreshCurrentView() {
    const main = $("#main-content");
    if (!main) return;
    if (currentTab === "roadmap") renderRoadmap(main);
    else if (currentTab === "vocab") renderVocabHub(main);
    else if (currentTab === "mock") window.MockExam.renderLobby(main, null, activeMockTestId || null, activeMockSkill || "L", activeMockMode || "practice");
    else if (currentTab === "leaderboard") window.LeaderboardService.render(main);
    else if (currentTab === "teacher") {
      if (!isTeacherSession(window.StorageService.getUser())) {
        setNavState({ tab: "roadmap", testId: "", skill: "L" }, { replace: true });
        renderAppShell();
        return;
      }
      window.TeacherPanel.render(main, () => renderAppShell(), () => {
        setNavState({ tab: "roadmap", testId: "", skill: "L" }, { replace: true });
        renderAppShell();
      });
    }
  }

  // ================= TAB 1: LỘ TRÌNH 36 BUỔI + DAILY CHALLENGE =================
  function renderRoadmap(container) {
    const user = window.StorageService.getUser();
    const classes = window.StorageService.getClasses();
    const cls = classes.find(c => c.Ma_Lop === user.Ma_Lop) || classes[0];
    const currentSessNum = Number(cls ? cls.Buoi_Hien_Tai : 6);
    const curSess = window.ROADMAP_SESSIONS.find(s => s.session === currentSessNum) || window.ROADMAP_SESSIONS[0];
    const streak = window.StorageService.getStreakInfo();

    const stagesToShow = activeStageFilter === 0
      ? window.ROADMAP_STAGES
      : window.ROADMAP_STAGES.filter(st => st.id === activeStageFilter);

    container.innerHTML = `
      <!-- DAILY CHALLENGE 5 PHÚT & STREAK -->
      <div class="card daily-card">
        <div class="daily-left">
          <div class="daily-badges">
            <span class="streak-pill">🔥 Chuỗi ngày học liên tiếp: <b>${streak.count} ngày</b></span>
            ${streak.doneToday ? `<span class="badge badge-done">✅ Đã hoàn thành hôm nay</span>` : `<span class="badge badge-accent">⏳ Chưa làm hôm nay</span>`}
          </div>
          <h2>⚡ Luyện tập hằng ngày (Daily Challenge – 5 phút)</h2>
          <p class="muted" style="margin:4px 0 0;">9 câu nhanh giúp con <b>xóa điểm 0</b>: 3 câu đầu dễ tạo tự tin + ôn Hộp từ hay quên + 4 ngữ pháp cốt lõi + 11 chủ đề. Hoàn thành cộng sao thẳng vào <b>Bảng thi đua tháng</b>!</p>
        </div>
        <div class="daily-right">
          <button type="button" class="btn btn-primary btn-lg" id="btn-start-daily">🚀 ${streak.doneToday ? "Luyện thêm Daily Challenge" : "Bắt đầu ngay (5 phút)"}</button>
        </div>
      </div>

      <div class="hero-current-session card">
        <div class="hero-left">
          <span class="badge badge-accent">📍 BUỔI HIỆN TẠI CỦA LỚP ${escapeHtml(cls ? cls.Ten_Lop : user.Ma_Lop)}</span>
          <h2>Buổi ${curSess.session} (${curSess.date}): ${escapeHtml(curSess.title)}</h2>
          <p class="muted">${escapeHtml(curSess.content)}</p>
          <div class="hw-box">📝 <b>Bài tập về nhà:</b> ${escapeHtml(curSess.homework)}</div>
        </div>
        <div class="hero-actions">
          <button type="button" class="btn btn-primary" id="hero-spiral-btn">⚡ Luyện Ôn cuốn chiếu 70-30 (Buổi ${curSess.session})</button>
          <button type="button" class="btn btn-outline" id="hero-flash-btn">🃏 Học Flashcard Buổi ${curSess.session}</button>
        </div>
      </div>

      <!-- 3 ƯU TIÊN TINH GỌN -->
      <div class="priority-bar">
        <button type="button" class="prio-pill ${activePriorityFilter === "all" ? "active" : ""}" data-prio="all">🎯 Tất cả 3 Ưu tiên</button>
        ${(window.ROADMAP_PRIORITIES || []).map(p => `
          <button type="button" class="prio-pill ${activePriorityFilter === p.id ? "active" : ""}" data-prio="${p.id}">${p.icon} ${p.label}</button>
        `).join("")}
      </div>

      <div class="stage-tabs">
        <button type="button" class="stage-tab ${activeStageFilter === 0 ? "active" : ""}" data-stage="0">Tất cả (36 buổi)</button>
        ${window.ROADMAP_STAGES.map(st => `
          <button type="button" class="stage-tab ${activeStageFilter === st.id ? "active" : ""}" data-stage="${st.id}">${st.name.split(":")[0]} (${st.range})</button>
        `).join("")}
      </div>

      ${stagesToShow.map(st => {
        const list = window.ROADMAP_SESSIONS.filter(s => s.stage === st.id && (activePriorityFilter === "all" || s.priority === activePriorityFilter));
        if (!list.length) return "";
        return `
          <div class="stage-section">
            <div class="stage-header" style="border-left: 5px solid ${st.color}; background: ${st.bg};">
              <h3>${st.name} <span class="muted">(${st.range})</span></h3>
              <p class="muted">${st.desc}</p>
            </div>
            <div class="sessions-grid">
              ${list.map(s => {
                const isCur = s.session === currentSessNum;
                const isPast = s.session < currentSessNum;
                const topicChips = (s.topics || []).map(tid => {
                  const t = window.VOCAB_TOPICS[tid];
                  return t ? `<span class="topic-chip">${t.icon} ${t.name}</span>` : "";
                }).join("");
                const gInfo = s.grammarId && window.CORE_GRAMMAR && window.CORE_GRAMMAR[s.grammarId];

                return `
                  <div class="card session-card ${isCur ? "session-current" : isPast ? "session-past" : ""}">
                    <div class="sess-top">
                      <span class="sess-num">Buổi ${s.session}</span>
                      <span class="sess-date">${s.date}</span>
                      ${isCur ? `<span class="badge badge-now">Đang học</span>` : isPast ? `<span class="badge badge-done">Đã qua</span>` : ""}
                    </div>
                    <h4>${escapeHtml(s.title)}</h4>
                    <div class="sess-book muted">${escapeHtml(s.book)}</div>
                    <div class="topic-chips">
                      ${topicChips}
                      ${gInfo ? `<span class="topic-chip grammar-chip">${gInfo.icon} ${gInfo.short}</span>` : ""}
                    </div>
                    <p class="sess-hw"><b>BTVN:</b> ${escapeHtml(s.homework)}</p>

                    ${s.extraLinks && s.extraLinks.length ? `
                      <div class="extra-links">
                        ${s.extraLinks.map(lk => `<a href="${lk.url}" target="_blank" rel="noopener" class="ext-link">🔗 ${escapeHtml(lk.label)}</a>`).join("")}
                      </div>` : ""}

                    <div class="sess-actions">
                      <button type="button" class="btn btn-outline btn-xs open-fc-btn" data-sess="${s.session}">🃏 Flashcard</button>
                      <button type="button" class="btn btn-primary btn-xs open-spiral-btn" data-sess="${s.session}">⚡ Ôn 70-30</button>
                      ${s.mockTestId ? `<button type="button" class="btn btn-success btn-xs open-mock-btn" data-mock="${s.mockTestId}">🎯 Mở đề thi</button>` : ""}
                    </div>
                  </div>
                  ${s.tetNoteAfter ? `
                    <div class="tet-banner">
                      ${s.tetNoteAfter}
                    </div>` : ""}
                `;
              }).join("")}
            </div>
          </div>
        `;
      }).join("")}
    `;

    container.querySelector("#btn-start-daily").onclick = () => launchDailyChallenge(container);
    container.querySelector("#hero-spiral-btn").onclick = () => launchSessionSpiral(container, curSess.session);
    container.querySelector("#hero-flash-btn").onclick = () => launchSessionFlashcard(container, curSess.session);

    container.querySelectorAll(".prio-pill").forEach(btn => {
      btn.onclick = () => {
        activePriorityFilter = btn.dataset.prio;
        renderRoadmap(container);
      };
    });

    container.querySelectorAll(".stage-tab").forEach(btn => {
      btn.onclick = () => {
        activeStageFilter = Number(btn.dataset.stage);
        renderRoadmap(container);
      };
    });

    container.querySelectorAll(".open-fc-btn").forEach(btn => {
      btn.onclick = () => launchSessionFlashcard(container, Number(btn.dataset.sess));
    });

    container.querySelectorAll(".open-spiral-btn").forEach(btn => {
      btn.onclick = () => launchSessionSpiral(container, Number(btn.dataset.sess));
    });

    container.querySelectorAll(".open-mock-btn").forEach(btn => {
      btn.onclick = () => {
        currentTab = "mock";
        renderAppShell();
        window.MockExam.renderLobby($("#main-content"), btn.dataset.mock);
      };
    });
  }

  function launchDailyChallenge(container) {
    const user = window.StorageService.getUser();
    const qs = window.StudyEngine.generateDailyChallenge();
    const todayLabel = new Date().toLocaleDateString("vi-VN");

    window.StudyEngine.renderExercise(
      container,
      qs,
      { title: `⚡ Daily Challenge (5 phút) – ${todayLabel}`, isMistakeMode: true },
      async result => {
        if (result) {
          const st = window.StorageService.recordDailyChallengeDone();
          await window.StorageService.saveResult({
            Ma_Lop: user.Ma_Lop,
            Ten_HS: user.Ten_HS,
            Loai: "BTVN",
            Ten_Bai_Hoac_De: `Daily Challenge (${todayLabel})`,
            Tong_Khien_Sao: result.stars,
            Phan_Tram: result.pct,
            Cac_Cau_Sai: result.wrongWords.join("; ")
          });
          alert(`🔥 Tuyệt vời! Chuỗi ngày học liên tiếp (Streak) của con hiện là ${st.count} ngày! Đã cộng +${result.stars} sao vào Bảng thi đua tháng.`);
        }
        renderAppShell();
      }
    );
  }

  function launchSessionFlashcard(container, sessionNum) {
    const sess = window.ROADMAP_SESSIONS.find(s => s.session === sessionNum);
    const words = window.StudyEngine.getWordsForSession(sessionNum);
    window.StudyEngine.renderFlashcards(
      container,
      words,
      `Buổi ${sessionNum} – ${sess ? sess.title : ""}`,
      () => renderAppShell()
    );
  }

  function launchSessionSpiral(container, sessionNum) {
    const user = window.StorageService.getUser();
    const sess = window.ROADMAP_SESSIONS.find(s => s.session === sessionNum);
    const qs = window.StudyEngine.generateSpiralExercise(sessionNum, "mixed", 10);

    window.StudyEngine.renderExercise(
      container,
      qs,
      { title: `Ôn cuốn chiếu 70-30 • Buổi ${sessionNum} (${sess ? sess.title : ""})` },
      async result => {
        if (result) {
          await window.StorageService.saveResult({
            Ma_Lop: user.Ma_Lop,
            Ten_HS: user.Ten_HS,
            Loai: "BTVN",
            Ten_Bai_Hoac_De: `Buổi ${sessionNum} – Ôn cuốn chiếu 70-30`,
            Tong_Khien_Sao: result.stars,
            Phan_Tram: result.pct,
            Cac_Cau_Sai: result.wrongWords.join("; ")
          });
        }
        renderAppShell();
      }
    );
  }

  // ================= TAB 2: KHO TỪ VỰNG 11 CHỦ ĐỀ & HỘP TỪ HAY QUÊN =================
  function renderVocabHub(container) {
    const mistakes = window.StorageService.getMistakes();
    const mastered = window.StorageService.getMasteredWords();
    const topics = Object.values(window.VOCAB_TOPICS);

    container.innerHTML = `
      <div class="section-head">
        <div>
          <h2>📚 Kho Từ vựng Starters (11 Chủ đề chuẩn Cambridge)</h2>
          <p class="muted">Đã thuộc <b>${mastered.length}</b> từ • Hộp từ hay quên đang có <b>${mistakes.length}</b> từ cần chinh phục (đúng 2 lần liên tiếp để gỡ).</p>
        </div>
      </div>

      <div class="card mistake-box-banner">
        <div>
          <h3>📌 Hộp từ hay quên (${mistakes.length} từ)</h3>
          <p class="muted">Tự động lưu lại các từ con bấm "Cần ôn lại" hoặc làm sai. Chỉ gỡ ra khi con trả lời đúng <b>2 lần liên tiếp</b>!</p>
        </div>
        <button type="button" class="btn btn-danger" id="btn-review-mistakes" ${mistakes.length === 0 ? "disabled" : ""}>
          🔥 Ôn lại câu hay sai (${mistakes.length})
        </button>
      </div>

      <h3 style="margin:18px 0 10px;">⭐ 4 Điểm Ngữ pháp Cốt lõi Pre A1 Starters (Đã tinh gọn)</h3>
      <div class="cards-grid" style="margin-bottom:22px;">
        ${Object.values(window.CORE_GRAMMAR || {}).map(g => `
          <div class="card topic-card" style="border-top: 4px solid #8b5cf6">
            <div class="topic-card-head">
              <span class="topic-icon">${g.icon}</span>
              <div>
                <h3>${g.short}</h3>
                <div class="muted">${g.questions.length} câu thực hành</div>
              </div>
            </div>
            <p class="muted" style="margin:0;font-size:0.86rem;">${g.rule}</p>
            <button type="button" class="btn btn-primary btn-sm g-act" data-gid="${g.id}">⚡ Luyện điểm ngữ pháp này</button>
          </div>
        `).join("")}
      </div>

      <h3 style="margin:18px 0 10px;">🗂️ 11 Chủ đề Từ vựng chuẩn Cambridge</h3>

      <div class="cards-grid">
        ${topics.map(t => `
          <div class="card topic-card" style="border-top: 4px solid ${t.color}">
            <div class="topic-card-head">
              <span class="topic-icon">${t.icon}</span>
              <div>
                <h3>${t.name}</h3>
                <div class="muted">${t.vi} • <b>${t.words.length}</b> từ</div>
              </div>
            </div>
            <div class="btn-row wrap-row">
              <button type="button" class="btn btn-outline btn-xs t-act" data-tid="${t.id}" data-mode="flashcard">🃏 Flashcard</button>
              <button type="button" class="btn btn-primary btn-xs t-act" data-tid="${t.id}" data-mode="quiz">📝 Quiz 4 đáp án</button>
              <button type="button" class="btn btn-outline btn-xs t-act" data-tid="${t.id}" data-mode="ear">🎧 Luyện tai</button>
              <button type="button" class="btn btn-outline btn-xs t-act" data-tid="${t.id}" data-mode="spelling">🔤 Spelling</button>
            </div>
          </div>
        `).join("")}
      </div>
    `;

    const user = window.StorageService.getUser();

    container.querySelectorAll(".g-act").forEach(btn => {
      btn.onclick = () => {
        const gid = btn.dataset.gid;
        const g = window.CORE_GRAMMAR[gid];
        const qs = window.StudyEngine.generateGrammarExercise(gid);
        window.StudyEngine.renderExercise(
          container,
          qs,
          { title: `Ngữ pháp cốt lõi: ${g ? g.title : gid}` },
          async result => {
            if (result) {
              await window.StorageService.saveResult({
                Ma_Lop: user.Ma_Lop,
                Ten_HS: user.Ten_HS,
                Loai: "BTVN",
                Ten_Bai_Hoac_De: `Ngữ pháp – ${g ? g.short : gid}`,
                Tong_Khien_Sao: result.stars,
                Phan_Tram: result.pct,
                Cac_Cau_Sai: result.wrongWords.join("; ")
              });
            }
            renderAppShell();
          }
        );
      };
    });

    $("#btn-review-mistakes").onclick = () => {
      const qs = window.StudyEngine.buildMistakeReviewQuestions();
      if (!qs.length) return;
      window.StudyEngine.renderExercise(
        container,
        qs,
        { title: "Ôn lại Hộp từ hay quên (Đúng 2 lần liên tiếp để gỡ)", isMistakeMode: true },
        async result => {
          if (result) {
            await window.StorageService.saveResult({
              Ma_Lop: user.Ma_Lop,
              Ten_HS: user.Ten_HS,
              Loai: "BTVN",
              Ten_Bai_Hoac_De: "Ôn Hộp từ hay quên",
              Tong_Khien_Sao: result.stars,
              Phan_Tram: result.pct,
              Cac_Cau_Sai: result.wrongWords.join("; ")
            });
          }
          renderAppShell();
        }
      );
    };

    container.querySelectorAll(".t-act").forEach(btn => {
      btn.onclick = () => {
        const tid = btn.dataset.tid;
        const mode = btn.dataset.mode;
        const topic = window.VOCAB_TOPICS[tid];
        if (!topic) return;

        if (mode === "flashcard") {
          window.StudyEngine.renderFlashcards(
            container,
            topic.words.map(w => ({ ...w, topicId: tid })),
            `${topic.icon} ${topic.name} (${topic.vi})`,
            () => renderAppShell()
          );
          return;
        }

        const allPool = window.StudyEngine.getAllVocabFlat();
        const words = topic.words.slice().sort(() => Math.random() - 0.5).slice(0, 10);
        const qs = words.map(w => {
          const item = { ...w, topicId: tid, isReview: false };
          if (tid === "names" && mode === "ear") {
            return {
              id: `NAME_${w.word.toLowerCase()}`,
              tag: "Đánh vần Names",
              kind: "ear_spell",
              word: w.word,
              vi: w.vi,
              pos: "n",
              topicId: "names",
              speechText: w.word,
              prompt: "Nghe đánh vần tên riêng và gõ lại chính xác:",
              answer: w.word
            };
          }
          // Dùng generator chuẩn
          const distractors = allPool.filter(x => x.word !== w.word && x.vi !== w.vi).sort(() => Math.random() - 0.5).slice(0, 3);
          if (mode === "quiz") {
            return {
              id: `Q_${w.word}`, tag: topic.name, kind: "quiz",
              word: w.word, pos: w.pos, vi: w.vi, topicId: tid, speechText: w.word,
              prompt: `Nghĩa tiếng Việt của "${w.word}" (${w.pos}) là gì?`,
              options: [w.vi, ...distractors.map(d => d.vi)].sort(() => Math.random() - 0.5),
              answer: w.vi
            };
          }
          if (mode === "ear") {
            return {
              id: `E_${w.word}`, tag: `Luyện tai • ${topic.name}`, kind: "ear_phrase",
              word: w.word, pos: w.pos, vi: w.vi, topicId: tid,
              speechText: `Look at the ${w.word}. ${w.word}.`,
              prompt: "Nghe giọng Anh-Anh (en-GB) và chọn từ con nghe được:",
              options: [w.word, ...distractors.map(d => d.word)].sort(() => Math.random() - 0.5),
              answer: w.word
            };
          }
          return {
            id: `S_${w.word}`, tag: `Spelling • ${topic.name}`, kind: "spelling",
            word: w.word, pos: w.pos, vi: w.vi, topicId: tid, speechText: w.word,
            prompt: `Sắp xếp chữ cái thành từ có nghĩa: "${w.vi}"`,
            scrambled: w.word.replace(/\s+/g, "").toLowerCase().split("").sort(() => Math.random() - 0.5),
            answer: w.word
          };
        });

        const modeLabel = mode === "quiz" ? "Quiz Từ vựng" : mode === "ear" ? "Luyện tai nghe" : "Spelling";
        window.StudyEngine.renderExercise(
          container,
          qs,
          { title: `${topic.icon} ${topic.name} – ${modeLabel}` },
          async result => {
            if (result) {
              await window.StorageService.saveResult({
                Ma_Lop: user.Ma_Lop,
                Ten_HS: user.Ten_HS,
                Loai: "BTVN",
                Ten_Bai_Hoac_De: `${topic.name} – ${modeLabel}`,
                Tong_Khien_Sao: result.stars,
                Phan_Tram: result.pct,
                Cac_Cau_Sai: result.wrongWords.join("; ")
              });
            }
            renderAppShell();
          }
        );
      };
    });
  }

  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  document.addEventListener("DOMContentLoaded", init);
})();
