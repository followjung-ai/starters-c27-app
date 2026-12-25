/**
 * Thư viện hình minh họa Vector SVG nền sáng, ít chi tiết nhiễu (thay thế ảnh cắt từ sách PDF)
 * - Listening Part 1: Tương tác nối dây trực tiếp từ Tên nhân vật vào đúng người trên hình SVG + Hoàn tác / Xóa dây
 * - Listening Part 4: Hình vẽ nét viền đen nền trắng (SVG) + Bảng màu bấm tô trực tiếp từng đồ vật
 * - Reading & Writing: Hình minh họa SVG gọn gàng, rõ nét cho các phần đọc hiểu
 */
window.SvgScenes = (function () {
  const PALETTE_COLORS = [
    { id: "red", label: "Đỏ (red)", hex: "#ef4444" },
    { id: "yellow", label: "Vàng (yellow)", hex: "#facc15" },
    { id: "brown", label: "Nâu (brown)", hex: "#a16207" },
    { id: "pink", label: "Hồng (pink)", hex: "#f472b6" },
    { id: "grey", label: "Xám (grey)", hex: "#94a3b8" },
    { id: "blue", label: "Xanh dương (blue)", hex: "#3b82f6" },
    { id: "green", label: "Xanh lá (green)", hex: "#22c55e" },
    { id: "purple", label: "Tím (purple)", hex: "#a855f7" },
    { id: "orange", label: "Cam (orange)", hex: "#fb923c" },
    { id: "white", label: "Tẩy trắng", hex: "#ffffff" }
  ];

  // =========================================================================
  // 1. LISTENING PART 1: INTERACTIVE LINE-MATCHING SVG SCENE
  // =========================================================================
  function mountPart1Matcher(containerEl, config, savedMatches, onChange) {
    // config: { title, names: [{id, label}], targets: [{id, label, x, y, role, color, detail, isExample, exampleName}] }
    const names = config.names || [];
    const targets = config.targets || [];
    const matches = { ...(savedMatches || {}) }; // { targetId: nameId }
    const history = []; // stack of targetId for Undo
    let selectedNameId = null;

    function draw() {
      const topNames = names.slice(0, Math.ceil(names.length / 2));
      const botNames = names.slice(Math.ceil(names.length / 2));

      // Tính tọa độ neo dây cho từng Name chip trong khung SVG (viewBox 760 x 440)
      const nameAnchors = {};
      topNames.forEach((n, i) => {
        const x = Math.round(((i + 0.5) / topNames.length) * 700 + 30);
        nameAnchors[n.id] = { x, y: 42 };
      });
      botNames.forEach((n, i) => {
        const x = Math.round(((i + 0.5) / botNames.length) * 700 + 30);
        nameAnchors[n.id] = { x, y: 398 };
      });

      // Vẽ dây nối (cả ví dụ lẫn dây bé nối)
      const linesSvg = [];
      targets.forEach(t => {
        if (t.isExample && t.exampleName && nameAnchors[t.exampleName]) {
          const a = nameAnchors[t.exampleName];
          linesSvg.push(`<line x1="${a.x}" y1="${a.y}" x2="${t.x}" y2="${t.y}" stroke="#64748b" stroke-width="3" stroke-dasharray="6 4" />`);
        } else if (matches[t.id] && nameAnchors[matches[t.id]]) {
          const a = nameAnchors[matches[t.id]];
          const st = config.checkState && config.checkState[t.id];
          const stroke = st === "correct" ? "#16a34a" : st === "wrong" ? "#dc2626" : "#2563eb";
          linesSvg.push(`<line x1="${a.x}" y1="${a.y}" x2="${t.x}" y2="${t.y}" stroke="${stroke}" stroke-width="4" stroke-linecap="round" />`);
        }
      });

      containerEl.innerHTML = `
        <div class="svg-interactive-box">
          <div class="svg-toolbar">
            <span class="svg-guide">👆 <b>Cách làm:</b> Bấm chọn <b>Tên nhân vật</b> (trên/dưới) → rồi bấm vào <b>đúng người trong tranh</b> để nối dây!</span>
            <div class="btn-row">
              <button type="button" class="btn btn-outline btn-xs" id="p1-undo">↩ Hoàn tác</button>
              <button type="button" class="btn btn-outline btn-xs" id="p1-clear">🗑 Xóa hết dây</button>
            </div>
          </div>

          <svg viewBox="0 0 760 440" class="scene-svg" role="img" aria-label="${config.title || "Listening Part 1"}">
            <!-- Nền sáng sạch, ít nhiễu -->
            <rect x="0" y="0" width="760" height="440" rx="16" fill="#f8fafc" />
            <rect x="20" y="64" width="720" height="312" rx="14" fill="#fffbeb" stroke="#cbd5e1" stroke-width="2" />
            <!-- Sàn phòng / bãi cỏ đơn giản -->
            <rect x="20" y="290" width="720" height="86" rx="0" fill="${config.theme === "park" ? "#dcfce7" : "#f1f5f9"}" />
            <!-- Bàn tiệc trung tâm (nếu chủ đề phòng tiệc) -->
            ${config.theme === "park"
              ? `<circle cx="670" cy="105" r="24" fill="#fde047" /><ellipse cx="140" cy="340" rx="95" ry="26" fill="#bae6fd" />`
              : `<ellipse cx="380" cy="280" rx="140" ry="38" fill="#d97706" opacity="0.22" stroke="#b45309" stroke-width="2" />
                 <rect x="350" y="246" width="60" height="24" rx="6" fill="#92400e" />
                 <rect x="355" y="240" width="50" height="8" rx="4" fill="#fef08a" />`
            }

            <!-- Các nhân vật trong tranh -->
            ${targets.map(t => {
              const matchedName = matches[t.id];
              const isSelectedTarget = !!matchedName;
              const st = config.checkState && config.checkState[t.id];
              const ringColor = st === "correct" ? "#16a34a" : st === "wrong" ? "#dc2626" : isSelectedTarget ? "#2563eb" : "#94a3b8";
              return `
                <g class="svg-target-person ${t.isExample ? "is-example" : ""}" data-tid="${t.id}" style="cursor:${t.isExample ? "default" : "pointer"}">
                  <circle cx="${t.x}" cy="${t.y}" r="42" fill="#ffffff" stroke="${ringColor}" stroke-width="${isSelectedTarget ? 4 : 2}" />
                  <!-- Đầu -->
                  <circle cx="${t.x}" cy="${t.y - 12}" r="14" fill="#fde68a" stroke="#334155" stroke-width="1.8" />
                  <!-- Thân áo -->
                  <path d="M ${t.x - 16} ${t.y + 24} Q ${t.x} ${t.y + 2} ${t.x + 16} ${t.y + 24} Z" fill="${t.color || "#60a5fa"}" stroke="#334155" stroke-width="1.8" />
                  <!-- Icon hành động đặc trưng -->
                  <text x="${t.x + 22}" y="${t.y - 16}" font-size="18" text-anchor="middle">${t.emoji || "🙂"}</text>
                  <!-- Nhãn mô tả ngắn -->
                  <rect x="${t.x - 52}" y="${t.y + 32}" width="104" height="22" rx="8" fill="#ffffff" stroke="#e2e8f0" />
                  <text x="${t.x}" y="${t.y + 47}" font-size="10.5" font-weight="800" fill="#1e293b" text-anchor="middle">${t.shortLabel}</text>
                  ${t.isExample ? `<text x="${t.x}" y="${t.y - 46}" font-size="10" font-weight="800" fill="#64748b" text-anchor="middle">Ví dụ (${t.exampleName})</text>` : ""}
                </g>
              `;
            }).join("")}

            <!-- Đường dây nối -->
            ${linesSvg.join("")}

            <!-- Thẻ Tên nhân vật (Hàng trên + Hàng dưới) -->
            ${names.map(n => {
              const a = nameAnchors[n.id];
              const isUsed = Object.values(matches).includes(n.id) || targets.some(t => t.isExample && t.exampleName === n.id);
              const isActive = selectedNameId === n.id;
              return `
                <g class="svg-name-chip" data-nid="${n.id}" style="cursor:pointer">
                  <rect x="${a.x - 46}" y="${a.y - 18}" width="92" height="34" rx="17"
                    fill="${isActive ? "#2563eb" : isUsed ? "#dbeafe" : "#ffffff"}"
                    stroke="${isActive ? "#1d4ed8" : "#3b82f6"}" stroke-width="2.2" />
                  <text x="${a.x}" y="${a.y + 4}" font-size="14" font-weight="900"
                    fill="${isActive ? "#ffffff" : "#1e3a8a"}" text-anchor="middle">${n.label}</text>
                </g>
              `;
            }).join("")}
          </svg>
        </div>
      `;

      containerEl.querySelectorAll(".svg-name-chip").forEach(el => {
        el.onclick = () => {
          const nid = el.dataset.nid;
          selectedNameId = selectedNameId === nid ? null : nid;
          draw();
        };
      });

      containerEl.querySelectorAll(".svg-target-person").forEach(el => {
        el.onclick = () => {
          if (el.classList.contains("is-example")) return;
          const tid = el.dataset.tid;
          if (!selectedNameId) {
            // Nếu chưa chọn tên, bấm vào người đã nối sẽ gỡ dây của người đó
            if (matches[tid]) {
              delete matches[tid];
              if (onChange) onChange({ ...matches });
              draw();
            } else {
              alert("Con hãy bấm chọn 1 Tên nhân vật ở hàng trên/dưới trước, rồi bấm vào người trong tranh nhé!");
            }
            return;
          }
          // Gỡ tên này nếu đang nối với người khác
          Object.keys(matches).forEach(k => { if (matches[k] === selectedNameId) delete matches[k]; });
          matches[tid] = selectedNameId;
          history.push(tid);
          selectedNameId = null;
          if (onChange) onChange({ ...matches });
          draw();
        };
      });

      containerEl.querySelector("#p1-undo").onclick = () => {
        const lastTid = history.pop();
        if (lastTid) {
          delete matches[lastTid];
          if (onChange) onChange({ ...matches });
          draw();
        }
      };

      containerEl.querySelector("#p1-clear").onclick = () => {
        Object.keys(matches).forEach(k => delete matches[k]);
        history.length = 0;
        selectedNameId = null;
        if (onChange) onChange({ ...matches });
        draw();
      };
    }

    draw();
  }

  // =========================================================================
  // 2. LISTENING PART 4: INTERACTIVE SVG COLOURING SCENE (Nét đen nền trắng)
  // =========================================================================
  function mountPart4Colouring(containerEl, config, savedColours, onChange) {
    // config: { title, items: [{id, label, x, y, shape, isExample, exampleHex}] }
    const items = config.items || [];
    const colours = { ...(savedColours || {}) }; // { itemId: "red" | "yellow" ... }
    let activeColor = PALETTE_COLORS[0];

    function colorHex(cid) {
      const found = PALETTE_COLORS.find(c => c.id === cid);
      return found ? found.hex : "#ffffff";
    }

    function drawRobotSvg(x, y, fillHex, strokeHex) {
      return `
        <line x1="${x}" y1="${y - 36}" x2="${x}" y2="${y - 26}" stroke="${strokeHex}" stroke-width="2.5" />
        <circle cx="${x}" cy="${y - 38}" r="4" fill="${fillHex}" stroke="${strokeHex}" stroke-width="2" />
        <rect x="${x - 16}" y="${y - 26}" width="32" height="22" rx="5" fill="${fillHex}" stroke="${strokeHex}" stroke-width="2.2" />
        <circle cx="${x - 6}" cy="${y - 15}" r="3" fill="#0f172a" />
        <circle cx="${x + 6}" cy="${y - 15}" r="3" fill="#0f172a" />
        <rect x="${x - 20}" y="${y - 2}" width="40" height="30" rx="5" fill="${fillHex}" stroke="${strokeHex}" stroke-width="2.2" />
        <rect x="${x - 29}" y="${y + 2}" width="9" height="18" rx="3" fill="${fillHex}" stroke="${strokeHex}" stroke-width="2" />
        <rect x="${x + 20}" y="${y + 2}" width="9" height="18" rx="3" fill="${fillHex}" stroke="${strokeHex}" stroke-width="2" />
        <rect x="${x - 14}" y="${y + 28}" width="10" height="14" rx="2" fill="${fillHex}" stroke="${strokeHex}" stroke-width="2" />
        <rect x="${x + 4}" y="${y + 28}" width="10" height="14" rx="2" fill="${fillHex}" stroke="${strokeHex}" stroke-width="2" />
      `;
    }

    function draw() {
      containerEl.innerHTML = `
        <div class="svg-interactive-box">
          <div class="svg-toolbar">
            <span class="svg-guide">🎨 <b>Cách tô màu:</b> Chọn màu ở bảng bên dưới → bấm trực tiếp vào <b>đồ vật nét đen nền trắng</b> trong tranh!</span>
            <button type="button" class="btn btn-outline btn-xs" id="p4-clear">🗑 Xóa hết màu</button>
          </div>

          <div class="palette-bar">
            ${PALETTE_COLORS.map(c => `
              <button type="button" class="pal-btn ${activeColor.id === c.id ? "active" : ""}" data-cid="${c.id}" title="${c.label}">
                <span class="pal-dot" style="background:${c.hex};"></span>
                <span>${c.id === "white" ? "Tẩy" : c.id}</span>
              </button>
            `).join("")}
          </div>

          <svg viewBox="0 0 760 400" class="scene-svg" role="img" aria-label="${config.title || "Listening Part 4 Colouring"}">
            <!-- Nền trắng sạch chuẩn bài thi tô màu Cambridge -->
            <rect x="0" y="0" width="760" height="400" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" />

            <!-- Bối cảnh phòng khách nét viền đen đơn giản -->
            <!-- Ghế Sofa (trái) -->
            <rect x="55" y="135" width="185" height="80" rx="14" fill="#f8fafc" stroke="#334155" stroke-width="2" />
            <text x="148" y="180" font-size="12" font-weight="800" fill="#64748b" text-anchor="middle">SOFA</text>

            <!-- Bàn giữa phòng -->
            <rect x="285" y="195" width="190" height="20" rx="6" fill="#f8fafc" stroke="#334155" stroke-width="2.2" />
            <line x1="305" y1="215" x2="305" y2="295" stroke="#334155" stroke-width="3" />
            <line x1="455" y1="215" x2="455" y2="295" stroke="#334155" stroke-width="3" />
            <text x="380" y="210" font-size="11" font-weight="800" fill="#475569" text-anchor="middle">TABLE</text>

            <!-- Kệ sách & Đèn (phải) -->
            <rect x="545" y="95" width="160" height="190" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="2" />
            <polygon points="600,82 650,82 638,44 612,44" fill="#fef9c3" stroke="#334155" stroke-width="2" />
            <line x1="625" y1="82" x2="625" y2="95" stroke="#334155" stroke-width="3" />
            <text x="625" y="34" font-size="11" font-weight="800" fill="#475569" text-anchor="middle">LAMP</text>

            <!-- Cậu bé & Chú chó (dưới trái) -->
            <text x="140" y="335" font-size="28" text-anchor="middle">🧒</text>
            <text x="140" y="356" font-size="11" font-weight="800" fill="#475569" text-anchor="middle">BOY</text>
            <text x="325" y="335" font-size="28" text-anchor="middle">🐶</text>
            <text x="325" y="356" font-size="11" font-weight="800" fill="#475569" text-anchor="middle">DOG</text>

            <!-- Các đồ vật/Robot tô màu -->
            ${items.map(it => {
              const curCol = it.isExample ? it.exampleColor : (colours[it.id] || "white");
              const fillHex = colorHex(curCol);
              const st = config.checkState && config.checkState[it.id];
              const strokeHex = st === "correct" ? "#16a34a" : st === "wrong" ? "#dc2626" : "#0f172a";
              return `
                <g class="svg-colour-item ${it.isExample ? "is-example" : ""}" data-iid="${it.id}" style="cursor:${it.isExample ? "default" : "pointer"}">
                  ${drawRobotSvg(it.x, it.y, fillHex, strokeHex)}
                  <rect x="${it.x - 58}" y="${it.y + 46}" width="116" height="20" rx="7" fill="#ffffff" stroke="#e2e8f0" />
                  <text x="${it.x}" y="${it.y + 60}" font-size="10" font-weight="800" fill="#1e293b" text-anchor="middle">${it.label}</text>
                  ${it.isExample ? `<text x="${it.x}" y="${it.y - 46}" font-size="10" font-weight="800" fill="#ea580c" text-anchor="middle">Ví dụ (${it.exampleColor})</text>` : ""}
                </g>
              `;
            }).join("")}
          </svg>
        </div>
      `;

      containerEl.querySelectorAll(".pal-btn").forEach(btn => {
        btn.onclick = () => {
          activeColor = PALETTE_COLORS.find(c => c.id === btn.dataset.cid) || PALETTE_COLORS[0];
          draw();
        };
      });

      containerEl.querySelectorAll(".svg-colour-item").forEach(el => {
        el.onclick = () => {
          if (el.classList.contains("is-example")) return;
          const iid = el.dataset.iid;
          if (activeColor.id === "white") delete colours[iid];
          else colours[iid] = activeColor.id;
          if (onChange) onChange({ ...colours });
          draw();
        };
      });

      containerEl.querySelector("#p4-clear").onclick = () => {
        Object.keys(colours).forEach(k => delete colours[k]);
        if (onChange) onChange({ ...colours });
        draw();
      };
    }

    draw();
  }

  // =========================================================================
  // 3. CLEAN VECTOR SCENE BANNER CHO READING & WRITING (không dùng ảnh PDF nhiễu)
  // =========================================================================
  function renderSimpleVectorCard(title, iconsList) {
    const icons = iconsList || ["📖", "✏️", "🌟"];
    return `
      <div class="svg-rw-banner">
        <div class="svg-rw-icons">${icons.map(ic => `<span>${ic}</span>`).join("")}</div>
        <div class="svg-rw-caption">${title}</div>
      </div>
    `;
  }

  return {
    PALETTE_COLORS,
    mountPart1Matcher,
    mountPart4Colouring,
    renderSimpleVectorCard
  };
})();
