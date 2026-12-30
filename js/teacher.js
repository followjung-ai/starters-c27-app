/**
 * Chế độ Giáo viên (Bảo vệ bằng mật khẩu, dễ đổi)
 * - Tạo / Sửa / Xóa lớp học & Chỉnh Buổi hiện tại riêng cho từng lớp
 * - Xem thống kê & Bảng xếp hạng theo lớp/tháng
 * - Nút "Xuất tổng kết tháng" copy nhanh text đẹp dán thẳng nhóm Zalo
 * - Cấu hình & Đồng bộ URL Google Apps Script (2 chiều)
 */
window.TeacherPanel = (function () {
  const UNLOCK_KEY = "teacher_unlocked";

  function isUnlocked() {
    try {
      return localStorage.getItem(UNLOCK_KEY) === "true" || sessionStorage.getItem(UNLOCK_KEY) === "true";
    } catch {
      return false;
    }
  }

  function setUnlocked(val) {
    try {
      if (val) {
        localStorage.setItem(UNLOCK_KEY, "true");
        sessionStorage.setItem(UNLOCK_KEY, "true");
      } else {
        localStorage.removeItem(UNLOCK_KEY);
        sessionStorage.removeItem(UNLOCK_KEY);
      }
    } catch (e) {
      console.warn("teacher_unlocked storage warning:", e);
    }
  }

  function render(container, onClassesChanged, onUnauthorized) {
    const curUser = window.StorageService.getUser();
    const isTeacherAccount = curUser && (curUser.role === "teacher" || String(curUser.Ma_HS || "").toUpperCase() === "TEACHER");
    if (!isTeacherAccount) {
      setUnlocked(false);
      if (typeof onUnauthorized === "function") {
        onUnauthorized();
      } else if (window.AppNav) {
        window.AppNav.setNavState({ tab: "roadmap", testId: "", skill: "L" }, { replace: true });
      }
      return;
    }

    if (!isUnlocked()) {
      container.innerHTML = `
        <div class="card center-box auth-card">
          <div class="big-emoji">👩‍🏫</div>
          <h2>Chế độ Giáo viên</h2>
          <p class="muted">Nhập mật khẩu giáo viên để quản lý lớp học, chỉnh buổi hiện tại và xuất tổng kết Zalo.</p>
          <div class="input-answer-row" style="max-width:360px;margin:16px auto;">
            <input type="password" id="t-pass-input" class="text-input" placeholder="Nhập mật khẩu giáo viên...">
            <button type="button" class="btn btn-primary" id="t-login-btn">Mở khóa</button>
          </div>
          <div id="t-login-err" class="fb-err hidden"></div>
        </div>
      `;

      const inp = container.querySelector("#t-pass-input");
      const btn = container.querySelector("#t-login-btn");
      const err = container.querySelector("#t-login-err");

      const tryLogin = () => {
        if (inp.value.trim() === window.StorageService.getTeacherPassword()) {
          setUnlocked(true);
          renderDashboard(container, onClassesChanged);
        } else {
          err.textContent = "❌ Mật khẩu chưa đúng! Vui lòng thử lại.";
          err.classList.remove("hidden");
        }
      };

      btn.onclick = tryLogin;
      inp.addEventListener("keydown", e => {
        if (e.key === "Enter") {
          e.preventDefault();
          tryLogin();
        }
      });
      return;
    }

    renderDashboard(container, onClassesChanged);
  }

  function renderDashboard(container, onClassesChanged) {
    const classes = window.StorageService.getClasses();
    const results = window.StorageService.getResults();
    const months = window.LeaderboardService.getAvailableMonths(results);
    const gasUrl = window.StorageService.getGasUrl();

    let filterClass = classes[0] ? classes[0].Ma_Lop : "C27";
    let filterMonth = window.StorageService.getCurrentMonthYear();
    if (!months.includes(filterMonth)) filterMonth = months[0];

    container.innerHTML = `
      <div class="section-head">
        <div>
          <h2>👩‍🏫 Bảng điều khiển Giáo viên</h2>
          <p class="muted">Quản lý đa lớp, điều chỉnh buổi hiện tại, đồng bộ Google Sheets & xuất báo cáo Zalo.</p>
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="t-lock-btn">🔒 Khóa / Đăng xuất Giáo viên</button>
      </div>

      <!-- 1. QUẢN LÝ LỚP HỌC -->
      <div class="card">
        <h3>🏫 1. Quản lý Lớp học & Buổi hiện tại</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Mã lớp</th>
                <th>Tên lớp</th>
                <th>Buổi hiện tại (1–36)</th>
                <th>Ngày bắt đầu</th>
                <th>Ghi chú</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              ${classes.map(c => `
                <tr>
                  <td><b>${escapeHtml(c.Ma_Lop)}</b></td>
                  <td>${escapeHtml(c.Ten_Lop)}</td>
                  <td>
                    <input type="number" min="1" max="36" value="${c.Buoi_Hien_Tai}" class="text-input sm-num cls-session-inp" data-code="${escapeHtml(c.Ma_Lop)}">
                  </td>
                  <td>${escapeHtml(c.Ngay_Bat_Dau || "")}</td>
                  <td>${escapeHtml(c.Ghi_Chu || "")}</td>
                  <td>
                    <button type="button" class="btn btn-primary btn-xs save-cls-btn" data-code="${escapeHtml(c.Ma_Lop)}">Lưu buổi</button>
                    <button type="button" class="btn btn-danger btn-xs del-cls-btn" data-code="${escapeHtml(c.Ma_Lop)}">Xóa</button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        <h4 style="margin-top:18px;">➕ Tạo hoặc Cập nhật lớp mới</h4>
        <div class="form-grid">
          <input type="text" id="new-ma" class="text-input" placeholder="Mã lớp (VD: C28)">
          <input type="text" id="new-ten" class="text-input" placeholder="Tên lớp (VD: Starters C28)">
          <input type="number" id="new-buoi" class="text-input" min="1" max="36" value="1" placeholder="Buổi hiện tại">
          <input type="text" id="new-ngay" class="text-input" placeholder="Ngày bắt đầu (VD: 05/01/2027)">
          <input type="text" id="new-note" class="text-input" placeholder="Ghi chú">
          <button type="button" class="btn btn-success" id="add-cls-btn">+ Thêm / Cập nhật lớp</button>
        </div>
      </div>

      <!-- 2. QUẢN LÝ DANH SÁCH HỌC SINH THEO LỚP (HOC_SINH) -->
      <div class="card">
        <div class="section-head" style="margin-bottom:10px;">
          <div>
            <h3>🧒 2. Quản lý Danh sách Học sinh theo Lớp (Sheet <code>HOC_SINH</code>)</h3>
            <p class="muted" style="margin:0;">Học sinh chỉ được chọn tên từ danh sách này (không gõ tự do) để bảo toàn 100% Streak & Bảng thi đua.</p>
          </div>
          <div class="filter-row">
            <select id="t-stu-class" class="text-input">
              ${classes.map(c => `<option value="${escapeHtml(c.Ma_Lop)}">${escapeHtml(c.Ten_Lop)} (${escapeHtml(c.Ma_Lop)})</option>`).join("")}
            </select>
          </div>
        </div>

        <label class="toggle-label" style="margin-bottom:14px;background:#f8fafc;padding:10px 12px;border-radius:10px;border:1px solid var(--border);">
          <input type="checkbox" id="t-pin-toggle" ${window.StorageService.isPinEnabled() ? "checked" : ""}>
          <span>🔐 <b>Bật mã PIN 4 số khi học sinh chọn tên</b> (Mặc định tắt để bé nhỏ dễ vào; khi bật, PIN lấy theo <code>PIN:xxxx</code> trong cột Ghi chú, mặc định <code>1234</code>).</span>
        </label>

        <div id="t-stu-table-wrap"></div>

        <div class="cards-grid" style="margin-top:14px;">
          <div class="card" style="background:#f8fafc;margin-bottom:0;">
            <h4 style="margin-top:0;">⚡ Dán nhanh nhiều học sinh (mỗi dòng 1 tên)</h4>
            <textarea id="t-bulk-names" class="text-input full-w" rows="5" placeholder="Nguyễn Minh Anh&#10;Trần Gia Bảo&#10;Lê Khánh Vy&#10;Phạm Bảo Nam"></textarea>
            <button type="button" class="btn btn-success btn-sm" id="t-bulk-add-btn" style="margin-top:8px;">⚡ Thêm nhanh danh sách vào lớp</button>
          </div>

          <div class="card" style="background:#f8fafc;margin-bottom:0;">
            <h4 style="margin-top:0;">✏️ Thêm / Sửa 1 học sinh</h4>
            <div style="display:flex;flex-direction:column;gap:8px;">
              <input type="hidden" id="t-edit-mahs">
              <input type="text" id="t-edit-ten" class="text-input" placeholder="Họ và Tên đầy đủ (VD: Nguyễn Minh Anh)">
              <input type="text" id="t-edit-ngan" class="text-input" placeholder="Tên gọi ngắn (VD: Minh Anh - để trống tự tạo)">
              <select id="t-edit-track" class="text-input">
                <option value="regular">📘 Nhóm Không Thi (regular)</option>
                <option value="exam">⭐ Nhóm Thi (exam)</option>
              </select>
              <input type="text" id="t-edit-ghichu" class="text-input" placeholder="Ghi chú / PIN (VD: PIN:2026)">
              <div class="btn-row">
                <button type="button" class="btn btn-primary btn-sm" id="t-save-one-stu">Lưu học sinh</button>
                <button type="button" class="btn btn-outline btn-sm" id="t-reset-stu-form">Làm mới</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. CHUỖI GIAO BTVN 36 BUỔI – COPY LINK ?day=X GỬI ZALO -->
      <div class="card">
        <h3>📅 3. Chuỗi giao BTVN 36 buổi – Copy link <code>?day=X</code> gửi Zalo</h3>
        <p class="muted" style="margin-bottom:8px;">Xoay vòng sẵn combo luyện Part liên tục theo sách Succeed &amp; 4 kỹ năng (🎧 📖 ✍️ 🎤).</p>
        <div class="hw-box" style="margin-bottom:12px;">
          📌 <b>Ghi chú phân nhóm tự động:</b> Nhóm <b>Không Thi (<code>regular</code>)</b> làm combo luyện Part và tự động gắn thêm <b>1 Đề Full</b> vào các buổi chia hết cho 3 (<b>Buổi 3, 6, 9...</b>). Riêng học viên <b>Nhóm Thi (<code>exam</code>)</b> <u>buổi nào cũng tự động cộng thêm 1 Đề Full 4 kỹ năng</u> (<code>mode=exam</code>)!
        </div>
        <div class="table-wrap" style="max-height:400px;overflow-y:auto;">
          <table class="data-table">
            <thead>
              <tr>
                <th>Buổi</th>
                <th>Nội dung BTVN hôm nay</th>
                <th>Giai đoạn / Đề Full</th>
                <th>Link gửi Zalo</th>
              </tr>
            </thead>
            <tbody>
              ${(window.DAILY_PLAN_36 || []).map(d => {
                const isFullCycle = d.day % 3 === 0;
                return `
                <tr>
                  <td><b>Buổi ${d.day}</b></td>
                  <td>
                    <div>${escapeHtml(d.skillIcons || "🎧 📖 ✍️ 🎤")} <b>${escapeHtml(d.comboLabel || d.title)}</b></div>
                    <div class="muted" style="font-size:0.82rem;">Chủ đề: ${escapeHtml(d.title)}</div>
                  </td>
                  <td>
                    <span class="badge">${escapeHtml(d.phase)}</span>
                    ${isFullCycle
                      ? `<span class="badge badge-gold" style="margin-left:4px;">🎯 + Full Test (Nhóm Không Thi)</span>`
                      : `<span class="badge" style="margin-left:4px;background:#eef2ff;color:#4338ca;">Chu kỳ ${d.cycleStep || ((d.day - 1) % 3 + 1)}/3</span>`}
                  </td>
                  <td><button type="button" class="btn btn-primary btn-xs copy-day-link" data-day="${d.day}" data-title="${escapeHtml(d.title)}">📋 Copy link gửi Zalo</button></td>
                </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <!-- 4. CHẾ ĐỘ CĂN TỌA ĐỘ HOTSPOT (images/scenes/) -->
      <div class="card">
        <h3>🎯 4. Chế độ căn tọa độ điểm chạm ảnh 2D (<code>images/scenes/</code>)</h3>
        <p class="muted">Chọn tranh bên dưới rồi bấm trực tiếp lên vị trí nhân vật/đồ vật trên ảnh để lấy nhanh tọa độ <code>{ x, y }</code> (%) dán vào <code>js/scene-hotspots.js</code>.</p>
        <div class="filter-row" style="margin-bottom:10px;">
          <select id="t-cal-scene" class="text-input">
            ${Object.entries(window.SCENE_HOTSPOTS || {}).map(([k, v]) => `<option value="${k}">${k} — ${escapeHtml(v.title)}</option>`).join("")}
          </select>
          <span id="t-cal-output" class="badge badge-accent">Bấm lên ảnh để lấy tọa độ x%, y%</span>
        </div>
        <div id="t-cal-stage" class="calibrator-stage"></div>
      </div>

      <!-- 5. THỐNG KÊ & XUẤT TỔNG KẾT ZALO -->
      <div class="card">
        <h3>📊 5. Thống kê lớp & Xuất tổng kết tháng (Dán Zalo)</h3>
        <div class="filter-row" style="margin-bottom:12px;">
          <select id="t-stat-class" class="text-input">
            ${classes.map(c => `<option value="${c.Ma_Lop}">${c.Ten_Lop} (${c.Ma_Lop})</option>`).join("")}
          </select>
          <select id="t-stat-month" class="text-input">
            ${months.map(m => `<option value="${m}" ${m === filterMonth ? "selected" : ""}>Tháng ${m}</option>`).join("")}
          </select>
          <button type="button" class="btn btn-primary" id="btn-export-zalo">📋 Xuất tổng kết tháng (Copy Zalo)</button>
        </div>
        <div id="t-stat-preview"></div>
        <textarea id="zalo-output" class="text-input zalo-box hidden" rows="9" readonly></textarea>
      </div>

      <!-- 3. KẾT NỐI GOOGLE SHEETS & ĐỔI MẬT KHẨU -->
      <div class="cards-grid">
        <div class="card">
          <h3>☁️ 3. Kết nối Google Sheets (Apps Script)</h3>
          <p class="muted">Dán URL Web App (kết thúc bằng <code>/exec</code>) sau khi Deploy file <code>gas/Code.gs</code>.</p>
          <input type="url" id="t-gas-url" class="text-input" style="width:100%;margin-bottom:10px;" value="${escapeHtml(gasUrl)}" placeholder="https://script.google.com/macros/s/.../exec">
          <div class="btn-row">
            <button type="button" class="btn btn-primary btn-sm" id="t-save-gas">Lưu & Đồng bộ ngay</button>
          </div>
          <div id="t-gas-status" class="muted" style="margin-top:8px;"></div>
        </div>

        <div class="card">
          <h3>🔐 4. Đổi mật khẩu Giáo viên</h3>
          <p class="muted">Đổi mật khẩu quản trị trên trình duyệt này (tối thiểu 4 ký tự).</p>
          <div class="input-answer-row">
            <input type="password" id="t-new-pass" class="text-input" placeholder="Nhập mật khẩu mới">
            <button type="button" class="btn btn-outline btn-sm" id="t-change-pass">Đổi mật khẩu</button>
          </div>
        </div>
      </div>
    `;

    container.querySelector("#t-lock-btn").onclick = () => {
      setUnlocked(false);
      render(container, onClassesChanged);
    };

    // Lưu buổi hiện tại từng lớp
    container.querySelectorAll(".save-cls-btn").forEach(btn => {
      btn.onclick = async () => {
        try {
          const code = btn.dataset.code;
          const inp = container.querySelector(`.cls-session-inp[data-code="${code}"]`);
          const cls = classes.find(c => c.Ma_Lop === code);
          if (!cls) return;
          cls.Buoi_Hien_Tai = Math.max(1, Math.min(36, Number(inp.value) || 1));
          await window.StorageService.upsertClass(cls);
          if (onClassesChanged) onClassesChanged();
          alert(`✅ Đã cập nhật lớp ${cls.Ten_Lop} sang Buổi ${cls.Buoi_Hien_Tai}!`);
        } catch (err) {
          console.warn("save-cls error:", err);
          alert("⚠️ Không thể đồng bộ mạng lúc này, nhưng thay đổi đã được lưu trên máy.");
        }
      };
    });

    // Xóa lớp
    container.querySelectorAll(".del-cls-btn").forEach(btn => {
      btn.onclick = async () => {
        try {
          const code = btn.dataset.code;
          if (classes.length <= 1) {
            alert("Cần giữ lại ít nhất 1 lớp học!");
            return;
          }
          if (confirm(`Xóa lớp ${code}?`)) {
            await window.StorageService.deleteClass(code);
            if (onClassesChanged) onClassesChanged();
            renderDashboard(container, onClassesChanged);
          }
        } catch (err) {
          console.warn("del-cls error:", err);
          alert("⚠️ Có lỗi mạng nhẹ khi xóa lớp trên Google Sheets, vui lòng thử lại sau.");
        }
      };
    });

    // Thêm/Cập nhật lớp
    container.querySelector("#add-cls-btn").onclick = async () => {
      try {
        const ma = container.querySelector("#new-ma").value.trim().toUpperCase();
        const ten = container.querySelector("#new-ten").value.trim();
        const buoi = Math.max(1, Math.min(36, Number(container.querySelector("#new-buoi").value) || 1));
        const ngay = container.querySelector("#new-ngay").value.trim();
        const note = container.querySelector("#new-note").value.trim();
        if (!ma || !ten) {
          alert("Vui lòng nhập Mã lớp và Tên lớp!");
          return;
        }
        await window.StorageService.upsertClass({
          Ma_Lop: ma, Ten_Lop: ten, Buoi_Hien_Tai: buoi, Ngay_Bat_Dau: ngay, Ghi_Chu: note
        });
        if (onClassesChanged) onClassesChanged();
        renderDashboard(container, onClassesChanged);
      } catch (err) {
        console.warn("add-cls error:", err);
        alert("⚠️ Mạng chập chờn khi đồng bộ lớp mới, dữ liệu đã được lưu trên thiết bị.");
      }
    };

    // ---- Quản lý Học sinh theo Lớp (HOC_SINH) ----
    const stuClassSel = container.querySelector("#t-stu-class");
    const stuWrap = container.querySelector("#t-stu-table-wrap");
    const pinToggle = container.querySelector("#t-pin-toggle");

    pinToggle.onchange = () => {
      window.StorageService.setPinEnabled(pinToggle.checked);
    };

    function renderStudentTable() {
      const maLop = stuClassSel.value;
      const stus = window.StorageService.getStudents(maLop);
      const baseUrl = window.location.origin + window.location.pathname;
      if (!stus.length) {
        stuWrap.innerHTML = `<p class="muted">Lớp <b>${escapeHtml(maLop)}</b> chưa có học sinh nào. Hãy dán danh sách ở khung bên dưới!</p>`;
        return;
      }
      stuWrap.innerHTML = `
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Mã HS</th>
                <th>Họ và Tên</th>
                <th>Trình độ</th>
                <th>Nhóm (Thi / Không Thi)</th>
                <th>Phần hay sai nhất</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              ${stus.map(s => {
                const track = window.StorageService.getStudentTrack(s);
                const isExam = track === "exam";
                const weak = window.StorageService.getStudentWeakSummary(s.Ma_HS);
                return `
                  <tr>
                    <td><code>${escapeHtml(s.Ma_HS)}</code></td>
                    <td><b>${escapeHtml(s.Ten_HS)}</b> ${isExam ? `<span class="badge badge-gold">⭐ Nhóm Thi</span>` : `<span class="badge">📘 Không Thi</span>`}</td>
                    <td>
                      <select class="text-input quick-level-sel" data-id="${escapeHtml(s.Ma_HS)}" style="padding:4px 8px;font-size:0.84rem;">
                        <option value="Yeu" ${s.Trinh_Do === "Yeu" ? "selected" : ""}>Yếu</option>
                        <option value="Trung_Binh" ${!s.Trinh_Do || s.Trinh_Do === "Trung_Binh" ? "selected" : ""}>Trung bình</option>
                        <option value="Kha" ${s.Trinh_Do === "Kha" ? "selected" : ""}>Khá</option>
                      </select>
                    </td>
                    <td>
                      <select class="text-input quick-track-sel" data-id="${escapeHtml(s.Ma_HS)}" style="padding:4px 8px;font-size:0.84rem;font-weight:700;">
                        <option value="exam" ${isExam ? "selected" : ""}>⭐ Nhóm Thi (exam)</option>
                        <option value="regular" ${!isExam ? "selected" : ""}>📘 Nhóm Không Thi (regular)</option>
                      </select>
                    </td>
                    <td style="font-size:0.84rem;">${escapeHtml(weak)}</td>
                    <td>
                      <button type="button" class="btn btn-primary btn-xs copy-review-btn" data-id="${escapeHtml(s.Ma_HS)}" data-lop="${escapeHtml(s.Ma_Lop)}">📋 Link ôn bù</button>
                      <button type="button" class="btn btn-outline btn-xs edit-stu-btn" data-id="${escapeHtml(s.Ma_HS)}">Sửa</button>
                      <button type="button" class="btn btn-danger btn-xs del-stu-btn" data-id="${escapeHtml(s.Ma_HS)}">Xóa</button>
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      `;

      stuWrap.querySelectorAll(".quick-level-sel").forEach(sel => {
        sel.onchange = async () => {
          try {
            const st = stus.find(x => x.Ma_HS === sel.dataset.id);
            if (!st) return;
            await window.StorageService.upsertStudent({ ...st, Trinh_Do: sel.value });
          } catch (err) {
            console.warn("quick-level error:", err);
          }
        };
      });

      stuWrap.querySelectorAll(".quick-track-sel").forEach(sel => {
        sel.onchange = async () => {
          try {
            const st = stus.find(x => x.Ma_HS === sel.dataset.id);
            if (!st) return;
            const track = sel.value === "exam" ? "exam" : "regular";
            await window.StorageService.upsertStudent({
              ...st,
              track,
              is_exam_student: track === "exam",
              Dang_Ky_Thi: track === "exam" ? "CO" : "KHONG"
            });
            renderStudentTable();
          } catch (err) {
            console.warn("quick-track error:", err);
          }
        };
      });

      stuWrap.querySelectorAll(".copy-review-btn").forEach(btn => {
        btn.onclick = async () => {
          const link = `${baseUrl}?review=1&hs=${encodeURIComponent(btn.dataset.id)}&class=${encodeURIComponent(btn.dataset.lop)}`;
          try {
            await navigator.clipboard.writeText(link);
            alert(`✅ Đã copy link ôn bù riêng:\n${link}`);
          } catch {
            prompt("Copy link ôn bù riêng cho phụ huynh:", link);
          }
        };
      });

      stuWrap.querySelectorAll(".edit-stu-btn").forEach(btn => {
        btn.onclick = () => {
          const st = stus.find(x => x.Ma_HS === btn.dataset.id);
          if (!st) return;
          container.querySelector("#t-edit-mahs").value = st.Ma_HS;
          container.querySelector("#t-edit-ten").value = st.Ten_HS;
          container.querySelector("#t-edit-ngan").value = st.Ten_Dang_Nhap_Ngan;
          container.querySelector("#t-edit-track").value = window.StorageService.getStudentTrack(st);
          container.querySelector("#t-edit-ghichu").value = st.Ghi_Chu;
          container.querySelector("#t-edit-ten").focus();
        };
      });

      stuWrap.querySelectorAll(".del-stu-btn").forEach(btn => {
        btn.onclick = async () => {
          try {
            if (confirm(`Xóa học sinh mã ${btn.dataset.id}?`)) {
              await window.StorageService.deleteStudent(btn.dataset.id);
              renderStudentTable();
            }
          } catch (err) {
            console.warn("del-stu error:", err);
            alert("⚠️ Lỗi mạng nhẹ khi xóa học sinh trên Google Sheets.");
          }
        };
      });
    }

    stuClassSel.onchange = renderStudentTable;
    renderStudentTable();

    container.querySelector("#t-bulk-add-btn").onclick = async () => {
      try {
        const maLop = stuClassSel.value;
        const raw = container.querySelector("#t-bulk-names").value;
        if (!raw.trim()) {
          alert("Vui lòng dán danh sách tên học sinh (mỗi dòng 1 tên)!");
          return;
        }
        const added = await window.StorageService.bulkAddStudents(maLop, raw);
        container.querySelector("#t-bulk-names").value = "";
        renderStudentTable();
        alert(`✅ Đã thêm ${added.length} học sinh mới vào lớp ${maLop} (và đồng bộ Sheet HOC_SINH)!`);
      } catch (err) {
        console.warn("bulk-add error:", err);
        alert("⚠️ Mạng chập chờn khi đồng bộ, danh sách đã được lưu tạm trên máy.");
      }
    };

    container.querySelector("#t-save-one-stu").onclick = async () => {
      try {
        const maLop = stuClassSel.value;
        const maHs = container.querySelector("#t-edit-mahs").value.trim();
        const ten = container.querySelector("#t-edit-ten").value.trim();
        const ngan = container.querySelector("#t-edit-ngan").value.trim();
        const track = container.querySelector("#t-edit-track").value === "exam" ? "exam" : "regular";
        const note = container.querySelector("#t-edit-ghichu").value.trim();
        if (!ten) {
          alert("Vui lòng nhập Họ và Tên học sinh!");
          return;
        }
        await window.StorageService.upsertStudent({
          Ma_Lop: maLop,
          Ma_HS: maHs || undefined,
          Ten_HS: ten,
          Ten_Dang_Nhap_Ngan: ngan || undefined,
          track,
          is_exam_student: track === "exam",
          Dang_Ky_Thi: track === "exam" ? "CO" : "KHONG",
          Ghi_Chu: note || "PIN:1234"
        });
        container.querySelector("#t-edit-mahs").value = "";
        container.querySelector("#t-edit-ten").value = "";
        container.querySelector("#t-edit-ngan").value = "";
        container.querySelector("#t-edit-track").value = "regular";
        container.querySelector("#t-edit-ghichu").value = "";
        renderStudentTable();
        alert("✅ Đã lưu thông tin học sinh!");
      } catch (err) {
        console.warn("save-one-stu error:", err);
        alert("⚠️ Mạng chập chờn khi đồng bộ, thông tin học sinh đã được lưu trên máy.");
      }
    };

    container.querySelector("#t-reset-stu-form").onclick = () => {
      container.querySelector("#t-edit-mahs").value = "";
      container.querySelector("#t-edit-ten").value = "";
      container.querySelector("#t-edit-ngan").value = "";
      container.querySelector("#t-edit-track").value = "regular";
      container.querySelector("#t-edit-ghichu").value = "";
    };

    // ---- Copy link ?day=X gửi Zalo ----
    const baseAppUrl = window.location.origin + window.location.pathname;
    container.querySelectorAll(".copy-day-link").forEach(btn => {
      btn.onclick = async () => {
        const day = btn.dataset.day;
        const dayUrl = `${baseAppUrl}?day=${day}`;
        try {
          await navigator.clipboard.writeText(dayUrl);
          const orig = btn.textContent;
          btn.textContent = `✅ Đã copy Buổi ${day}!`;
          setTimeout(() => { btn.textContent = orig; }, 1800);
          alert(`Đã copy link Buổi ${day}!\n${dayUrl}`);
        } catch {
          prompt(`Đã tạo link Buổi ${day} (copy để gửi Zalo):`, dayUrl);
        }
      };
    });

    // ---- Chế độ căn tọa độ Hotspot ----
    const calSel = container.querySelector("#t-cal-scene");
    const calStage = container.querySelector("#t-cal-stage");
    const calOut = container.querySelector("#t-cal-output");

    function renderCalibrator() {
      const cfg = (window.SCENE_HOTSPOTS || {})[calSel.value];
      if (!cfg) return;
      calStage.innerHTML = `
        <div class="scene-stage" id="cal-click-area" style="cursor:crosshair;">
          <img src="${cfg.image}" alt="${escapeHtml(cfg.title)}" class="scene-bg-img"
            onerror="this.outerHTML='<div class=\\'scene-placeholder\\'>🖼️ Chưa có ảnh <code>${cfg.image}</code> — Bạn vẫn có thể bấm thử trên khung 16:9 này để xem tọa độ x%, y%!</div>'">
          ${(cfg.hotspots || []).map((h, i) => `<div class="hotspot-pin" style="left:${h.x}%;top:${h.y}%;pointer-events:none;"><span class="hs-dot">${i}</span></div>`).join("")}
        </div>
      `;
      const area = calStage.querySelector("#cal-click-area");
      area.onclick = async e => {
        const rect = area.getBoundingClientRect();
        const x = Math.round(((e.clientX - rect.left) / rect.width) * 1000) / 10;
        const y = Math.round(((e.clientY - rect.top) / rect.height) * 1000) / 10;
        const snippet = `{ x: ${x}, y: ${y} }`;
        calOut.textContent = `Tọa độ vừa bấm: ${snippet} (đã copy)`;
        try { await navigator.clipboard.writeText(snippet); } catch {}
      };
    }
    if (calSel && calStage) {
      calSel.onchange = renderCalibrator;
      renderCalibrator();
    }

    // Thống kê nhanh
    const statClassEl = container.querySelector("#t-stat-class");
    const statMonthEl = container.querySelector("#t-stat-month");
    const previewEl = container.querySelector("#t-stat-preview");
    const zaloBox = container.querySelector("#zalo-output");

    function updateStatPreview() {
      filterClass = statClassEl.value;
      filterMonth = statMonthEl.value;
      const rankedExam = window.LeaderboardService.computeRankings(filterClass, filterMonth, "exam");
      const rankedReg = window.LeaderboardService.computeRankings(filterClass, filterMonth, "regular");
      const clsResults = results.filter(r => r.Ma_Lop === filterClass && r.Thang_Nam === filterMonth);
      const topExam = rankedExam[0] ? `${rankedExam[0].name} (${rankedExam[0].totalPoints > 0 ? "+" : ""}${rankedExam[0].totalPoints}đ)` : "Chưa có";
      const topReg = rankedReg[0] ? `${rankedReg[0].name} (${rankedReg[0].totalPoints > 0 ? "+" : ""}${rankedReg[0].totalPoints}đ)` : "Chưa có";
      previewEl.innerHTML = `
        <div class="stat-chips">
          <span class="stat-chip">👥 Tham gia: <b>${rankedExam.length + rankedReg.length}</b> (${rankedExam.length} Thi • ${rankedReg.length} Không Thi)</span>
          <span class="stat-chip">📝 Tổng lượt nộp: <b>${clsResults.length}</b></span>
          <span class="stat-chip">🥇 Top Nhóm Thi: <b>${escapeHtml(topExam)}</b></span>
          <span class="stat-chip">🥇 Top Không Thi: <b>${escapeHtml(topReg)}</b></span>
        </div>
      `;
    }

    statClassEl.onchange = updateStatPreview;
    statMonthEl.onchange = updateStatPreview;
    updateStatPreview();

    container.querySelector("#btn-export-zalo").onclick = async () => {
      const text = window.LeaderboardService.generateZaloSummary(statClassEl.value, statMonthEl.value);
      zaloBox.value = text;
      zaloBox.classList.remove("hidden");
      try {
        await navigator.clipboard.writeText(text);
        alert("✅ Đã copy nội dung tổng kết tháng! Thầy/Cô có thể dán thẳng vào nhóm Zalo lớp.");
      } catch {
        zaloBox.select();
        alert("Đã tạo nội dung tổng kết bên dưới, Thầy/Cô hãy bôi đen và Copy dán vào Zalo nhé!");
      }
    };

    // GAS URL
    container.querySelector("#t-save-gas").onclick = async () => {
      const statusEl = container.querySelector("#t-gas-status");
      try {
        const url = container.querySelector("#t-gas-url").value.trim();
        window.StorageService.setGasUrl(url);
        if (!url) {
          statusEl.textContent = "Đã xóa URL — Hệ thống chạy chế độ lưu cục bộ (LocalStorage).";
          return;
        }
        statusEl.textContent = "⏳ Đang kết nối và đồng bộ dữ liệu từ Google Sheets...";
        const res = await window.StorageService.syncFromGas();
        if (res.ok) {
          statusEl.textContent = "✅ Kết nối Google Sheets thành công! Đã đồng bộ dữ liệu.";
          if (onClassesChanged) onClassesChanged();
        } else {
          statusEl.textContent = `⚠️ Không thể kết nối (${res.reason}). Kiểm tra lại quyền "Anyone" khi Deploy Web App.`;
        }
      } catch (err) {
        console.warn("save-gas error:", err);
        if (statusEl) statusEl.textContent = "⚠️ Lỗi mạng khi kết nối Google Sheets. Dữ liệu cục bộ vẫn an toàn.";
      }
    };

    // Change password
    container.querySelector("#t-change-pass").onclick = () => {
      const np = container.querySelector("#t-new-pass").value;
      if (window.StorageService.setTeacherPassword(np)) {
        alert("✅ Đã đổi mật khẩu Giáo viên thành công!");
        container.querySelector("#t-new-pass").value = "";
      } else {
        alert("Mật khẩu mới cần ít nhất 4 ký tự!");
      }
    };
  }

  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  return {
    render,
    isUnlocked,
    lock: () => setUnlocked(false)
  };
})();
