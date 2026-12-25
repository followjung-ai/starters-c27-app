/**
 * Chế độ Giáo viên (Bảo vệ bằng mật khẩu, dễ đổi)
 * - Tạo / Sửa / Xóa lớp học & Chỉnh Buổi hiện tại riêng cho từng lớp
 * - Xem thống kê & Bảng xếp hạng theo lớp/tháng
 * - Nút "Xuất tổng kết tháng" copy nhanh text đẹp dán thẳng nhóm Zalo
 * - Cấu hình & Đồng bộ URL Google Apps Script (2 chiều)
 */
window.TeacherPanel = (function () {
  let unlocked = false;

  function render(container, onClassesChanged) {
    if (!unlocked) {
      container.innerHTML = `
        <div class="card center-box auth-card">
          <div class="big-emoji">👩‍🏫</div>
          <h2>Chế độ Giáo viên</h2>
          <p class="muted">Nhập mật khẩu giáo viên để quản lý lớp học, chỉnh buổi hiện tại và xuất tổng kết Zalo.</p>
          <div class="input-answer-row" style="max-width:360px;margin:16px auto;">
            <input type="password" id="t-pass-input" class="text-input" placeholder="Mật khẩu (mặc định: starters2026)">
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
          unlocked = true;
          renderDashboard(container, onClassesChanged);
        } else {
          err.textContent = "❌ Mật khẩu chưa đúng! (Mặc định ban đầu: starters2026)";
          err.classList.remove("hidden");
        }
      };

      btn.onclick = tryLogin;
      inp.addEventListener("keydown", e => { if (e.key === "Enter") tryLogin(); });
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
        <button type="button" class="btn btn-outline btn-sm" id="t-lock-btn">🔒 Khóa lại</button>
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

      <!-- 2. THỐNG KÊ & XUẤT TỔNG KẾT ZALO -->
      <div class="card">
        <h3>📊 2. Thống kê lớp & Xuất tổng kết tháng (Dán Zalo)</h3>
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
      unlocked = false;
      render(container, onClassesChanged);
    };

    // Lưu buổi hiện tại từng lớp
    container.querySelectorAll(".save-cls-btn").forEach(btn => {
      btn.onclick = async () => {
        const code = btn.dataset.code;
        const inp = container.querySelector(`.cls-session-inp[data-code="${code}"]`);
        const cls = classes.find(c => c.Ma_Lop === code);
        if (!cls) return;
        cls.Buoi_Hien_Tai = Math.max(1, Math.min(36, Number(inp.value) || 1));
        await window.StorageService.upsertClass(cls);
        if (onClassesChanged) onClassesChanged();
        alert(`✅ Đã cập nhật lớp ${cls.Ten_Lop} sang Buổi ${cls.Buoi_Hien_Tai}!`);
      };
    });

    // Xóa lớp
    container.querySelectorAll(".del-cls-btn").forEach(btn => {
      btn.onclick = async () => {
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
      };
    });

    // Thêm/Cập nhật lớp
    container.querySelector("#add-cls-btn").onclick = async () => {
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
    };

    // Thống kê nhanh
    const statClassEl = container.querySelector("#t-stat-class");
    const statMonthEl = container.querySelector("#t-stat-month");
    const previewEl = container.querySelector("#t-stat-preview");
    const zaloBox = container.querySelector("#zalo-output");

    function updateStatPreview() {
      filterClass = statClassEl.value;
      filterMonth = statMonthEl.value;
      const ranked = window.LeaderboardService.computeRankings(filterClass, filterMonth);
      const clsResults = results.filter(r => r.Ma_Lop === filterClass && r.Thang_Nam === filterMonth);
      previewEl.innerHTML = `
        <div class="stat-chips">
          <span class="stat-chip">👥 Học sinh tham gia: <b>${ranked.length}</b></span>
          <span class="stat-chip">📝 Tổng lượt nộp bài: <b>${clsResults.length}</b></span>
          <span class="stat-chip">🥇 Dẫn đầu: <b>${ranked[0] ? `${ranked[0].name} (${ranked[0].totalStars}⭐)` : "Chưa có"}</b></span>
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
      const url = container.querySelector("#t-gas-url").value.trim();
      const statusEl = container.querySelector("#t-gas-status");
      window.StorageService.setGasUrl(url);
      if (!url) {
        statusEl.textContent = "Đã xóa URL — Hệ thống chạy chế độ lưu cục bộ (LocalStorage).";
        return;
      }
      statusEl.textContent = "⏳ Đang kết nối và đồng bộ dữ liệu từ Google Sheets...";
      const res = await window.StorageService.syncFromGas();
      if (res.ok) {
        statusEl.textContent = "✅ Kết nối Google Sheets thành công! Đã đồng bộ 4 sheet.";
        if (onClassesChanged) onClassesChanged();
      } else {
        statusEl.textContent = `⚠️ Không thể kết nối (${res.reason}). Kiểm tra lại quyền "Anyone" khi Deploy Web App.`;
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

  return { render };
})();
