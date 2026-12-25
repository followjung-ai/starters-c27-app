/**
 * Bảng thi đua hoàn thành xuất sắc cuối tháng (Leaderboard chọn quà)
 * - Lọc riêng theo từng Lớp & từng Tháng (VD: 12/2026, 01/2027)
 * - Mỗi bài tập/đề thi chỉ tính lần nộp điểm cao nhất
 * - Cộng tổng Số sao / khiên trong tháng; nếu bằng nhau ưu tiên % trung bình cao hơn
 * - Hỗ trợ tạo mẫu text tổng kết tháng để dán thẳng vào nhóm Zalo lớp
 */
window.LeaderboardService = (function () {
  function getAvailableMonths(results) {
    const set = new Set([window.StorageService.getCurrentMonthYear(), "12/2026", "01/2027", "02/2027", "03/2027"]);
    (results || []).forEach(r => {
      if (r.Thang_Nam) set.add(String(r.Thang_Nam));
    });
    return Array.from(set).sort().reverse();
  }

  function computeRankings(maLop, monthYear) {
    const allResults = window.StorageService.getResults() || [];
    const filtered = allResults.filter(r =>
      String(r.Ma_Lop) === String(maLop) &&
      String(r.Thang_Nam) === String(monthYear)
    );

    // Gom theo học sinh -> mỗi bài/đề chỉ lấy lần nộp cao nhất
    const byStudent = {};
    filtered.forEach(r => {
      const name = String(r.Ten_HS || "").trim();
      if (!name) return;
      const key = name.toLowerCase();
      if (!byStudent[key]) {
        byStudent[key] = { name, bestByTask: {} };
      }
      const taskKey = `${r.Loai || "BTVN"}__${r.Ten_Bai_Hoac_De || "BaiTap"}`;
      const stars = Number(r.Tong_Khien_Sao || 0);
      const pct = Number(r.Phan_Tram || (r.Loai === "THI_AO" ? Math.round((stars / 15) * 100) : Math.round((stars / 5) * 100)));

      const prev = byStudent[key].bestByTask[taskKey];
      if (!prev || stars > prev.stars || (stars === prev.stars && pct > prev.pct)) {
        byStudent[key].bestByTask[taskKey] = { stars, pct, loai: r.Loai, title: r.Ten_Bai_Hoac_De };
      }
    });

    const ranked = Object.values(byStudent).map(st => {
      const tasks = Object.values(st.bestByTask);
      const totalStars = tasks.reduce((s, t) => s + t.stars, 0);
      const avgPct = tasks.length ? Math.round(tasks.reduce((s, t) => s + t.pct, 0) / tasks.length) : 0;
      return {
        name: st.name,
        totalStars,
        avgPct,
        taskCount: tasks.length
      };
    });

    // Sắp xếp: Tổng sao/khiên giảm dần -> % trung bình giảm dần -> Tên A-Z
    ranked.sort((a, b) => {
      if (b.totalStars !== a.totalStars) return b.totalStars - a.totalStars;
      if (b.avgPct !== a.avgPct) return b.avgPct - a.avgPct;
      return a.name.localeCompare(b.name, "vi");
    });

    return ranked;
  }

  function generateZaloSummary(maLop, monthYear) {
    const classes = window.StorageService.getClasses();
    const cls = classes.find(c => c.Ma_Lop === maLop);
    const className = cls ? cls.Ten_Lop : maLop;
    const ranked = computeRankings(maLop, monthYear);

    const lines = [
      `🏆 TỔNG KẾT THI ĐUA THÁNG ${monthYear} – LỚP ${className.toUpperCase()} 🏆`,
      `🎁 Thứ tự ưu tiên chọn quà cuối tháng (tính theo điểm cao nhất mỗi bài):`,
      ``
    ];

    if (ranked.length === 0) {
      lines.push(`Chưa có dữ liệu nộp bài trong tháng ${monthYear}.`);
    } else {
      const medals = ["🥇 TOP 1", "🥈 TOP 2", "🥉 TOP 3"];
      ranked.forEach((st, idx) => {
        const prefix = idx < 3 ? medals[idx] : `#${idx + 1}`;
        lines.push(`${prefix}: ${st.name} — ⭐ ${st.totalStars} sao/khiên (TB ${st.avgPct}% • ${st.taskCount} bài)`);
      });
    }

    lines.push(``);
    lines.push(`👏 Cô/Thầy tuyên dương tất cả các con đã chăm chỉ ôn tập Starters! Các bạn Top 1, 2, 3 sẽ được ưu tiên chọn quà trước trong buổi tổng kết nhé! 🎉`);
    return lines.join("\n");
  }

  function render(container, defaultClassCode = null) {
    const classes = window.StorageService.getClasses();
    const user = window.StorageService.getUser();
    const results = window.StorageService.getResults();
    const months = getAvailableMonths(results);

    let selectedClass = defaultClassCode || (user && user.Ma_Lop) || (classes[0] && classes[0].Ma_Lop) || "C27";
    let selectedMonth = window.StorageService.getCurrentMonthYear();
    if (!months.includes(selectedMonth)) selectedMonth = months[0];

    function draw() {
      const ranked = computeRankings(selectedClass, selectedMonth);
      const top3 = ranked.slice(0, 3);

      container.innerHTML = `
        <div class="section-head">
          <div>
            <h2>🏆 Bảng thi đua hoàn thành xuất sắc cuối tháng</h2>
            <p class="muted">🎁 <b>Thứ tự ưu tiên chọn quà cuối tháng</b> • Mỗi bài tập/đề thi chỉ tính lần nộp cao nhất. Nếu bằng sao sẽ ưu tiên % trung bình cao hơn.</p>
          </div>
          <div class="filter-row">
            <select id="lb-class" class="text-input">
              ${classes.map(c => `<option value="${c.Ma_Lop}" ${c.Ma_Lop === selectedClass ? "selected" : ""}>${c.Ten_Lop} (${c.Ma_Lop})</option>`).join("")}
            </select>
            <select id="lb-month" class="text-input">
              ${months.map(m => `<option value="${m}" ${m === selectedMonth ? "selected" : ""}>Tháng ${m}</option>`).join("")}
            </select>
          </div>
        </div>

        ${ranked.length === 0 ? `
          <div class="card center-box">
            <div class="big-emoji">🌟</div>
            <h3>Chưa có học sinh nộp bài trong Tháng ${selectedMonth}</h3>
            <p class="muted">Các con hãy hoàn thành bài tập trong Lộ trình hoặc Phòng thi ảo để ghi tên lên bảng vàng nhận quà cuối tháng nhé!</p>
          </div>
        ` : `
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
                  <div class="podium-stars">⭐ ${st.totalStars} sao/khiên</div>
                  <div class="muted">TB ${st.avgPct}% • ${st.taskCount} bài hoàn thành</div>
                </div>`;
            }).join("")}
          </div>

          <div class="card table-card">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Hạng</th>
                  <th>Họ và Tên</th>
                  <th>Số bài</th>
                  <th>% Trung bình</th>
                  <th>Tổng Sao / Khiên</th>
                </tr>
              </thead>
              <tbody>
                ${ranked.map((st, i) => `
                  <tr class="${user && user.Ten_HS.toLowerCase() === st.name.toLowerCase() ? "me-row" : ""}">
                    <td><b>${i === 0 ? "🥇 1" : i === 1 ? "🥈 2" : i === 2 ? "🥉 3" : i + 1}</b></td>
                    <td>${escapeHtml(st.name)} ${i < 3 ? `<span class="badge badge-gold">Ưu tiên quà #${i + 1}</span>` : ""}</td>
                    <td>${st.taskCount}</td>
                    <td>${st.avgPct}%</td>
                    <td><strong class="star-col">⭐ ${st.totalStars}</strong></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `}
      `;

      container.querySelector("#lb-class").onchange = e => { selectedClass = e.target.value; draw(); };
      container.querySelector("#lb-month").onchange = e => { selectedMonth = e.target.value; draw(); };
    }

    draw();
  }

  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  return {
    getAvailableMonths,
    computeRankings,
    generateZaloSummary,
    render
  };
})();
