/**
 * Bảng thi đua hoàn thành xuất sắc cuối tháng – StartersUp (starters-up)
 * - Chỉ lấy học viên đang tồn tại trong danh sách lớp hiện tại (loại bỏ bản ghi mồ côi)
 * - Ẩn tài khoản Giáo viên / admin / test khỏi cả 2 BXH
 * - Chia 2 Tab rõ ràng: BXH Nhóm Thi (exam) & BXH Nhóm Không Thi (regular)
 * - Công thức điểm thi đua theo % hoàn thành:
 *     >= 90%: +10 điểm | 70–89%: +5 điểm | 50–69%: 0 điểm | < 50%: -3 điểm
 * - Bài mode=exam chỉ tính lần nộp đầu tiên (chống cày điểm ảo)
 */
window.LeaderboardService = (function () {
  function getAvailableMonths(results) {
    const set = new Set([window.StorageService.getCurrentMonthYear(), "12/2026", "01/2027", "02/2027", "03/2027"]);
    (results || []).forEach(r => {
      if (r.Thang_Nam) set.add(String(r.Thang_Nam));
    });
    return Array.from(set).sort().reverse();
  }

  function pctToRacePoints(pct) {
    const p = Number(pct || 0);
    if (p >= 90) return 10;
    if (p >= 70) return 5;
    if (p >= 50) return 0;
    return -3;
  }

  function getPointTier(points) {
    const pts = Number(points || 0);
    if (pts >= 10) return { label: `+${pts} điểm`, cls: "pt-badge-green" };
    if (pts >= 5) return { label: `+${pts} điểm`, cls: "pt-badge-blue" };
    if (pts === 0) return { label: "0 điểm", cls: "pt-badge-gray" };
    if (pts > 0) return { label: `+${pts} điểm`, cls: "pt-badge-blue" };
    return { label: `${pts} điểm`, cls: "pt-badge-red" };
  }

  function formatPointBadge(points, isSingleTask = false) {
    const pts = Number(points || 0);
    if (isSingleTask) {
      const tier = getPointTier(pts);
      return `<span class="pt-badge ${tier.cls}">${tier.label}</span>`;
    }
    const cls = pts > 0 ? (pts >= 10 ? "pt-badge-green" : "pt-badge-blue") : pts === 0 ? "pt-badge-gray" : "pt-badge-red";
    const label = pts > 0 ? `+${pts} điểm` : `${pts} điểm`;
    return `<span class="pt-badge ${cls}">${label}</span>`;
  }

  function parseResultPct(r) {
    if (r.Phan_Tram !== undefined && r.Phan_Tram !== null && r.Phan_Tram !== "") {
      return Math.max(0, Math.min(100, Math.round(Number(r.Phan_Tram) || 0)));
    }
    const stars = Number(r.Tong_Khien_Sao || 0);
    return r.Loai === "THI_AO" ? Math.round((stars / 15) * 100) : Math.round((stars / 5) * 100);
  }

  /**
   * Tính BXH chỉ từ học viên đang tồn tại trong danh sách lớp hiện tại.
   * @param {string} maLop
   * @param {string} monthYear
   * @param {"exam"|"regular"|"all"} trackFilter
   */
  function computeRankings(maLop, monthYear, trackFilter = "all") {
    const storage = window.StorageService;
    const allStudents = storage.getStudents(maLop) || [];

    // Lọc học viên hợp lệ (ẩn Giáo viên / admin / test) & đúng nhóm
    const validStudents = allStudents.filter(st => {
      if (storage.isExcludedAccount(st)) return false;
      const tr = storage.getStudentTrack(st);
      if (trackFilter === "exam" && tr !== "exam") return false;
      if (trackFilter === "regular" && tr !== "regular") return false;
      return true;
    });

    if (validStudents.length === 0) return [];

    // Map tra cứu nhanh theo Ma_HS và Ten_HS / Ten_Dang_Nhap_Ngan
    const byId = {};
    const byName = {};
    const studentMap = {};
    validStudents.forEach(st => {
      const key = st.Ma_HS || st.Ten_HS.trim().toLowerCase();
      studentMap[key] = {
        maHs: st.Ma_HS,
        name: st.Ten_HS,
        track: storage.getStudentTrack(st),
        tasks: {}
      };
      if (st.Ma_HS) byId[String(st.Ma_HS).trim()] = key;
      if (st.Ten_HS) byName[String(st.Ten_HS).trim().toLowerCase()] = key;
      if (st.Ten_Dang_Nhap_Ngan) byName[String(st.Ten_Dang_Nhap_Ngan).trim().toLowerCase()] = key;
    });

    const allResults = storage.getResults() || [];
    const filtered = allResults.filter(r =>
      String(r.Ma_Lop) === String(maLop) &&
      String(r.Thang_Nam) === String(monthYear)
    );

    // Sắp xếp theo thời gian tăng dần để đảm bảo mode=exam luôn lấy đúng LẦN NỘP ĐẦU TIÊN
    const ordered = filtered.map((r, idx) => ({ r, idx })).sort((a, b) => {
      const ta = Number(a.r.Submitted_At || 0);
      const tb = Number(b.r.Submitted_At || 0);
      if (ta && tb && ta !== tb) return ta - tb;
      return a.idx - b.idx;
    });

    ordered.forEach(({ r }) => {
      if (storage.isExcludedAccount(r.Ten_HS) || storage.isExcludedAccount({ Ma_HS: r.Ma_HS, Ten_HS: r.Ten_HS })) {
        return;
      }
      const idKey = r.Ma_HS ? byId[String(r.Ma_HS).trim()] : null;
      const nameKey = r.Ten_HS ? byName[String(r.Ten_HS).trim().toLowerCase()] : null;
      const studentKey = idKey || nameKey;
      if (!studentKey || !studentMap[studentKey]) return; // Loại bỏ hoàn toàn bản ghi mồ côi

      const stEntry = studentMap[studentKey];
      const taskKey = `${r.Loai || "BTVN"}__${String(r.Ten_Bai_Hoac_De || "BaiTap").trim()}`;
      const isExamMode = String(r.Mode || "").toLowerCase() === "exam" || r.Loai === "THI_AO";
      const pct = parseResultPct(r);
      const points = pctToRacePoints(pct);

      const prev = stEntry.tasks[taskKey];
      if (isExamMode) {
        // Với bài mode=exam, chỉ tính LẦN NỘP ĐẦU TIÊN để chống cày điểm ảo
        if (!prev) {
          stEntry.tasks[taskKey] = { pct, points, isExamMode: true };
        }
      } else {
        if (!prev || pct > prev.pct) {
          stEntry.tasks[taskKey] = { pct, points, isExamMode: false };
        }
      }
    });

    const ranked = Object.values(studentMap)
      .map(st => {
        const tasks = Object.values(st.tasks);
        const totalPoints = tasks.reduce((s, t) => s + t.points, 0);
        const avgPct = tasks.length ? Math.round(tasks.reduce((s, t) => s + t.pct, 0) / tasks.length) : 0;
        return {
          maHs: st.maHs,
          name: st.name,
          track: st.track,
          totalPoints,
          avgPct,
          taskCount: tasks.length
        };
      });

    // Sắp xếp: Tổng điểm thi đua giảm dần -> % trung bình cao hơn -> có nộp bài trước -> Tên A-Z
    ranked.sort((a, b) => {
      if (b.totalPoints !== a.totalPoints) return b.totalPoints - a.totalPoints;
      if (b.avgPct !== a.avgPct) return b.avgPct - a.avgPct;
      if (b.taskCount !== a.taskCount) return b.taskCount - a.taskCount;
      return a.name.localeCompare(b.name, "vi");
    });

    return ranked;
  }

  function generateZaloSummary(maLop, monthYear, trackFilter = "all") {
    const classes = window.StorageService.getClasses();
    const cls = classes.find(c => c.Ma_Lop === maLop);
    const className = cls ? cls.Ten_Lop : maLop;

    const groupsToExport = trackFilter === "all"
      ? [
          { key: "exam", title: "NHÓM THI (EXAM)" },
          { key: "regular", title: "NHÓM KHÔNG THI (REGULAR)" }
        ]
      : [{ key: trackFilter, title: trackFilter === "exam" ? "NHÓM THI (EXAM)" : "NHÓM KHÔNG THI (REGULAR)" }];

    const lines = [
      `🏆 TỔNG KẾT THI ĐUA THÁNG ${monthYear} – LỚP ${className.toUpperCase()} (StartersUp) 🏆`,
      `🎁 Thứ tự ưu tiên chọn quà cuối tháng (tính theo điểm thi đua: ≥90% +10đ, 70–89% +5đ, 50–69% 0đ, <50% -3đ):`,
      ``
    ];

    const medals = ["🥇 TOP 1", "🥈 TOP 2", "🥉 TOP 3"];
    groupsToExport.forEach(grp => {
      const ranked = computeRankings(maLop, monthYear, grp.key);
      lines.push(`📌 ${grp.title}:`);
      if (ranked.length === 0) {
        lines.push(`   Chưa có dữ liệu nộp bài trong tháng ${monthYear}.`);
      } else {
        ranked.forEach((st, idx) => {
          const prefix = idx < 3 ? medals[idx] : `#${idx + 1}`;
          const ptsLabel = st.totalPoints > 0 ? `+${st.totalPoints}` : `${st.totalPoints}`;
          lines.push(`   ${prefix}: ${st.name} — ${ptsLabel} điểm (TB ${st.avgPct}% • ${st.taskCount} đề/bài)`);
        });
      }
      lines.push(``);
    });

    lines.push(`👏 Cô/Thầy tuyên dương tất cả các con đã chăm chỉ ôn tập trên StartersUp! Các bạn Top 1, 2, 3 mỗi bảng sẽ được ưu tiên chọn quà trước nhé! 🎉`);
    return lines.join("\n");
  }

  function render(container, defaultClassCode = null) {
    let classes = window.StorageService.getClasses();
    const user = window.StorageService.getUser();
    let results = window.StorageService.getResults();
    let months = getAvailableMonths(results);

    let selectedClass = defaultClassCode || (user && user.Ma_Lop) || (classes[0] && classes[0].Ma_Lop) || "C27";
    let selectedMonth = window.StorageService.getCurrentMonthYear();
    if (!months.includes(selectedMonth)) selectedMonth = months[0];

    const userTrack = user && user.Ma_HS !== "TEACHER"
      ? window.StorageService.getStudentTrack(user)
      : "exam";
    let activeTrackTab = userTrack === "regular" ? "regular" : "exam";

    function draw(syncNote = "") {
      classes = window.StorageService.getClasses();
      results = window.StorageService.getResults();
      months = getAvailableMonths(results);
      if (!months.includes(selectedMonth)) selectedMonth = months[0];

      const examCount = computeRankings(selectedClass, selectedMonth, "exam").length;
      const regularCount = computeRankings(selectedClass, selectedMonth, "regular").length;
      const ranked = computeRankings(selectedClass, selectedMonth, activeTrackTab);
      const top3 = ranked.filter(st => st.taskCount > 0).slice(0, 3);
      const groupTitle = activeTrackTab === "exam" ? "Nhóm Thi" : "Nhóm Không Thi";

      container.innerHTML = `
        <div class="section-head">
          <div>
            <h2>🏆 Bảng thi đua StartersUp – Tháng ${escapeHtml(selectedMonth)}</h2>
            <p class="muted">🎁 <b>Ưu tiên chọn quà riêng từng nhóm</b> • Điểm thi đua:
              <span class="pt-badge pt-badge-green">≥ 90%: +10 điểm</span>
              <span class="pt-badge pt-badge-blue">70–89%: +5 điểm</span>
              <span class="pt-badge pt-badge-gray">50–69%: 0 điểm</span>
              <span class="pt-badge pt-badge-red">&lt; 50%: -3 điểm</span>
              • Bài <code>mode=exam</code> chỉ tính lần nộp đầu tiên.
              ${syncNote ? `<span class="badge badge-done" style="margin-left:6px;">${escapeHtml(syncNote)}</span>` : ""}
            </p>
          </div>
          <div class="filter-row">
            <select id="lb-class" class="text-input">
              ${classes.map(c => `<option value="${escapeHtml(c.Ma_Lop)}" ${c.Ma_Lop === selectedClass ? "selected" : ""}>${escapeHtml(c.Ten_Lop)} (${escapeHtml(c.Ma_Lop)})</option>`).join("")}
            </select>
            <select id="lb-month" class="text-input">
              ${months.map(m => `<option value="${escapeHtml(m)}" ${m === selectedMonth ? "selected" : ""}>Tháng ${escapeHtml(m)}</option>`).join("")}
            </select>
            <button type="button" class="btn btn-outline btn-xs" id="lb-refresh-btn">🔄 Làm mới BXH</button>
          </div>
        </div>

        <div class="lb-track-tabs">
          <button type="button" class="lb-track-tab ${activeTrackTab === "exam" ? "active" : ""}" data-track="exam">
            ⭐ BXH Nhóm Thi <span class="tab-cnt">${examCount}</span>
          </button>
          <button type="button" class="lb-track-tab ${activeTrackTab === "regular" ? "active" : ""}" data-track="regular">
            📘 BXH Nhóm Không Thi <span class="tab-cnt">${regularCount}</span>
          </button>
        </div>

        ${ranked.length === 0 ? `
          <div class="card center-box">
            <div class="big-emoji">🌟</div>
            <h3>Chưa có học viên nào thuộc ${groupTitle} trong danh sách lớp</h3>
            <p class="muted">Giáo viên có thể thêm học viên hoặc phân nhóm tại Trang Giáo viên để hiển thị trên <b>BXH ${groupTitle}</b>.</p>
          </div>
        ` : `
          ${top3.length > 0 ? `
          <div class="podium-grid">
            ${[1, 0, 2].map(pos => {
              const st = top3[pos];
              if (!st) return `<div class="podium-card podium-empty"></div>`;
              const rank = pos + 1;
              const medal = rank === 1 ? "🥇" : rank === 2 ? "🥈" : "🥉";
              return `
                <div class="podium-card rank-${rank}">
                  <div class="podium-medal">${medal}</div>
                  <div class="podium-rank">TOP ${rank} • Ưu tiên chọn quà #${rank}</div>
                  <div class="podium-name">${escapeHtml(st.name)}</div>
                  <div class="podium-stars">${formatPointBadge(st.totalPoints)}</div>
                  <div class="muted">TB ${st.avgPct}% • ${st.taskCount} đề/bài hoàn thành</div>
                </div>`;
            }).join("")}
          </div>` : ""}

          <div class="card table-card">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Hạng</th>
                  <th>Họ và Tên (${groupTitle})</th>
                  <th>Số đề/bài hoàn thành</th>
                  <th>% trung bình</th>
                  <th>Tổng điểm thi đua</th>
                </tr>
              </thead>
              <tbody>
                ${ranked.map((st, i) => {
                  const hasSubmitted = st.taskCount > 0;
                  const topBadge = (i < 3 && hasSubmitted) ? `<span class="badge badge-gold">Ưu tiên chọn quà #${i + 1}</span>` : "";
                  const rankCell = hasSubmitted
                    ? (i === 0 ? "🥇 1" : i === 1 ? "🥈 2" : i === 2 ? "🥉 3" : i + 1)
                    : (i + 1);
                  return `
                  <tr class="${user && user.Ten_HS && user.Ten_HS.toLowerCase() === st.name.toLowerCase() ? "me-row" : ""}">
                    <td><b>${rankCell}</b></td>
                    <td>${escapeHtml(st.name)} ${topBadge}</td>
                    <td>${st.taskCount}</td>
                    <td><b>${st.avgPct}%</b></td>
                    <td>${formatPointBadge(st.totalPoints)}</td>
                  </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
        `}
      `;

      container.querySelector("#lb-class").onchange = e => { selectedClass = e.target.value; draw(); };
      container.querySelector("#lb-month").onchange = e => { selectedMonth = e.target.value; draw(); };
      container.querySelector("#lb-refresh-btn").onclick = () => fetchFreshAndDraw();
      container.querySelectorAll(".lb-track-tab").forEach(btn => {
        btn.onclick = () => {
          activeTrackTab = btn.dataset.track;
          draw();
        };
      });
    }

    async function fetchFreshAndDraw() {
      container.innerHTML = `
        <div class="card center-box" style="margin:24px auto;max-width:480px;">
          <div class="big-emoji">⏳</div>
          <h3>Đang đồng bộ danh sách học viên &amp; BXH mới nhất...</h3>
          <p class="muted">Đang bỏ qua bộ nhớ đệm cũ và tải dữ liệu tươi từ máy chủ.</p>
        </div>
      `;
      const syncRes = await window.StorageService.syncFromGas({ forceFresh: true });
      draw(syncRes && syncRes.ok ? "✅ Dữ liệu mới nhất" : "⚠️ Đang hiển thị bản lưu gần nhất");
    }

    fetchFreshAndDraw();
  }

  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  return {
    getAvailableMonths,
    pctToRacePoints,
    formatPointBadge,
    computeRankings,
    generateZaloSummary,
    render
  };
})();
