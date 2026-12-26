/**
 * Quản lý ảnh minh họa 2D Cartoon (images/scenes/<ten-file>.png) + Điểm chạm Hotspot (x%, y%)
 * ĐÃ BỎ HOÀN TOÀN hình vẽ người/vật bằng hình tròn SVG sơ sài.
 * - Nếu ảnh 2D chưa tạo/chưa tải lên: hiện khung giữ chỗ gọn gàng (placeholder) hướng dẫn xem IMAGE_PROMPTS.md.
 * - Toàn bộ tọa độ hotspot (x%, y%) tách riêng tại window.SCENE_HOTSPOTS để giáo viên dễ căn chỉnh
 *   bằng công cụ [Chế độ căn tọa độ] trong Tab Giáo viên.
 */
window.SCENE_HOTSPOTS = {
  // Mock Test 01 - Listening Part 1 (Nối tên)
  mock01_L_p1: {
    image: "images/scenes/mock01_L_p1.png",
    title: "Bữa tiệc sinh nhật (Mock Test 01 – Part 1)",
    names: [
      { id: "Alice", label: "Alice" },
      { id: "Eva", label: "Eva" },
      { id: "Matt", label: "Matt" },
      { id: "Nick", label: "Nick" },
      { id: "Hugo", label: "Hugo" },
      { id: "Grace", label: "Grace" },
      { id: "Mark", label: "Mark" }
    ],
    hotspots: [
      { id: "L1_EX", x: 15, y: 52, label: "Cô bé cầm máy ảnh", isExample: true, exampleName: "Eva" },
      { id: "L1_1", x: 58, y: 48, label: "Cô bé tóc vàng cạnh bánh" },
      { id: "L1_2", x: 84, y: 66, label: "Cậu bé đeo kính uống cam" },
      { id: "L1_3", x: 30, y: 34, label: "Cậu bé áo xanh cầm điện thoại" },
      { id: "L1_4", x: 44, y: 46, label: "Phụ nữ đeo kính bưng bánh" },
      { id: "L1_5", x: 72, y: 52, label: "Cậu bé mũ xanh đang ăn" }
    ]
  },

  // Mock Test 01 - Listening Part 4 (Tô màu)
  mock01_L_p4: {
    image: "images/scenes/mock01_L_p4.png",
    title: "Phòng khách tô màu Robot (Mock Test 01 – Part 4)",
    hotspots: [
      { id: "L4_EX", x: 14, y: 68, label: "Next to boy", isExample: true, exampleColor: "orange" },
      { id: "L4_1", x: 50, y: 68, label: "Under the table" },
      { id: "L4_2", x: 80, y: 38, label: "Under the lamp" },
      { id: "L4_3", x: 32, y: 78, label: "Between boy & dog" },
      { id: "L4_4", x: 22, y: 26, label: "Behind the sofa" },
      { id: "L4_5", x: 50, y: 38, label: "On the table" }
    ]
  },

  // Succeed / Authentic - Listening Part 1 (Công viên)
  park_L_p1: {
    image: "images/scenes/park_L_p1.png",
    title: "Bối cảnh công viên (Listening Part 1)",
    names: [
      { id: "Ben", label: "Ben" },
      { id: "Anna", label: "Anna" },
      { id: "Dan", label: "Dan" },
      { id: "Sue", label: "Sue" },
      { id: "May", label: "May" },
      { id: "Bill", label: "Bill" },
      { id: "Sam", label: "Sam" }
    ],
    hotspots: [
      { id: "P1_EX", x: 14, y: 50, label: "Chơi đàn ghi-ta", isExample: true, exampleName: "Sue" },
      { id: "P1_1", x: 32, y: 64, label: "Đạp xe xanh lá" },
      { id: "P1_2", x: 48, y: 38, label: "Đang ăn kem" },
      { id: "P1_3", x: 66, y: 34, label: "Thả diều đỏ" },
      { id: "P1_4", x: 84, y: 52, label: "Đọc sách dưới cây" },
      { id: "P1_5", x: 62, y: 72, label: "Đang đá bóng" }
    ]
  },

  // Succeed / Authentic - Listening Part 4 (Tô màu)
  livingroom_L_p4: {
    image: "images/scenes/livingroom_L_p4.png",
    title: "Phòng khách tô màu (Listening Part 4)",
    hotspots: [
      { id: "P4_EX", x: 14, y: 68, label: "Next to boy", isExample: true, exampleColor: "orange" },
      { id: "P4_1", x: 50, y: 68, label: "Under the table" },
      { id: "P4_2", x: 80, y: 38, label: "Under the lamp" },
      { id: "P4_3", x: 32, y: 78, label: "Between boy & dog" },
      { id: "P4_4", x: 22, y: 26, label: "Behind the sofa" },
      { id: "P4_5", x: 50, y: 38, label: "On the table" }
    ]
  }
};

window.SceneRenderer = (function () {
  const PALETTE_COLORS = [
    { id: "red", label: "Đỏ", hex: "#ef4444" },
    { id: "yellow", label: "Vàng", hex: "#facc15" },
    { id: "brown", label: "Nâu", hex: "#a16207" },
    { id: "pink", label: "Hồng", hex: "#f472b6" },
    { id: "grey", label: "Xám", hex: "#94a3b8" },
    { id: "blue", label: "Xanh dương", hex: "#3b82f6" },
    { id: "green", label: "Xanh lá", hex: "#22c55e" },
    { id: "purple", label: "Tím", hex: "#a855f7" },
    { id: "orange", label: "Cam", hex: "#fb923c" },
    { id: "white", label: "Tẩy", hex: "#ffffff" }
  ];

  function colorHex(cid) {
    const f = PALETTE_COLORS.find(c => c.id === cid);
    return f ? f.hex : "#ffffff";
  }

  /**
   * Listening Part 1: Ảnh 2D Cartoon + Hotspot x%, y% + Nối dây trực tiếp
   * @param {boolean} hideHints - Ẩn nhãn gợi ý tiếng Việt khi ở Bước 3 (thi thật)
   */
  function mountPart1Scene(containerEl, sceneKey, idPrefix, savedMatches, checkState, hideHints, onChange) {
    const cfg = window.SCENE_HOTSPOTS[sceneKey] || window.SCENE_HOTSPOTS.park_L_p1;
    const names = cfg.names || [];
    const hotspots = (cfg.hotspots || []).map((h, idx) => ({
      ...h,
      qid: h.isExample ? h.id : (idPrefix ? `${idPrefix}_${idx}` : h.id)
    }));

    const matches = { ...(savedMatches || {}) };
    const history = [];
    let selectedNameId = null;
    let imgMissing = false;

    function draw() {
      const topNames = names.slice(0, Math.ceil(names.length / 2));
      const botNames = names.slice(Math.ceil(names.length / 2));

      // Tọa độ % cho đường dây nối (overlay SVG chỉ vẽ đường thẳng nối, KHÔNG vẽ người tròn)
      const namePos = {};
      topNames.forEach((n, i) => { namePos[n.id] = { x: ((i + 0.5) / topNames.length) * 100, y: 2 }; });
      botNames.forEach((n, i) => { namePos[n.id] = { x: ((i + 0.5) / botNames.length) * 100, y: 98 }; });

      const linesHtml = hotspots.map(h => {
        const nid = h.isExample ? h.exampleName : matches[h.qid];
        if (!nid || !namePos[nid]) return "";
        const np = namePos[nid];
        const st = checkState && checkState[h.qid];
        const stroke = h.isExample ? "#64748b" : st === "correct" ? "#16a34a" : st === "wrong" ? "#dc2626" : "#2563eb";
        const dash = h.isExample ? `stroke-dasharray="2 1.5"` : "";
        return `<line x1="${np.x}" y1="${np.y}" x2="${h.x}" y2="${h.y}" stroke="${stroke}" stroke-width="0.9" stroke-linecap="round" ${dash} />`;
      }).join("");

      containerEl.innerHTML = `
        <div class="scene-box">
          <div class="svg-toolbar">
            <span class="svg-guide">👆 Bấm chọn <b>Tên nhân vật</b> (trên/dưới) → bấm vào <b>điểm chạm trên tranh</b> để nối dây!</span>
            <div class="btn-row">
              <button type="button" class="btn btn-outline btn-xs" id="sc-undo">↩ Hoàn tác</button>
              <button type="button" class="btn btn-outline btn-xs" id="sc-clear">🗑 Xóa hết dây</button>
            </div>
          </div>

          <!-- Hàng tên trên -->
          <div class="name-chips-row">
            ${topNames.map(n => renderNameChip(n)).join("")}
          </div>

          <!-- Khung ảnh 2D 16:9 + Hotspot chạm + Đường dây nối -->
          <div class="scene-stage">
            ${imgMissing ? `
              <div class="scene-placeholder">
                <div class="ph-icon">🖼️</div>
                <div><b>Chưa có ảnh 2D:</b> <code>${cfg.image}</code></div>
                <div class="muted">Xem prompt tạo ảnh trong <code>IMAGE_PROMPTS.md</code> rồi lưu vào thư mục <code>images/scenes/</code>. Bé vẫn có thể bấm các điểm chạm bên dưới để làm bài!</div>
              </div>
            ` : `<img src="${cfg.image}" alt="${cfg.title}" class="scene-bg-img" id="sc-bg-img">`}

            <svg class="scene-lines-overlay" viewBox="0 0 100 100" preserveAspectRatio="none">
              ${linesHtml}
            </svg>

            ${hotspots.map((h, i) => {
              const matched = h.isExample ? h.exampleName : matches[h.qid];
              const st = checkState && checkState[h.qid];
              const cls = st === "correct" ? "hs-ok" : st === "wrong" ? "hs-err" : matched ? "hs-active" : "";
              return `
                <button type="button" class="hotspot-pin ${cls} ${h.isExample ? "hs-example" : ""}"
                  data-qid="${h.qid}" style="left:${h.x}%;top:${h.y}%;" title="${hideHints ? `Vị trí ${i}` : h.label}">
                  <span class="hs-dot">${h.isExample ? "★" : i}</span>
                  ${matched ? `<span class="hs-tag">${matched}</span>` : (!hideHints ? `<span class="hs-hint">${h.label}</span>` : "")}
                </button>
              `;
            }).join("")}
          </div>

          <!-- Hàng tên dưới -->
          <div class="name-chips-row">
            ${botNames.map(n => renderNameChip(n)).join("")}
          </div>
        </div>
      `;

      const bgImg = containerEl.querySelector("#sc-bg-img");
      if (bgImg) {
        bgImg.onerror = () => {
          imgMissing = true;
          draw();
        };
      }

      containerEl.querySelectorAll(".name-chip-btn").forEach(btn => {
        btn.onclick = () => {
          const nid = btn.dataset.nid;
          selectedNameId = selectedNameId === nid ? null : nid;
          draw();
        };
      });

      containerEl.querySelectorAll(".hotspot-pin").forEach(btn => {
        btn.onclick = () => {
          if (btn.classList.contains("hs-example")) return;
          const qid = btn.dataset.qid;
          if (!selectedNameId) {
            if (matches[qid]) {
              delete matches[qid];
              if (onChange) onChange({ ...matches });
              draw();
            } else {
              alert("Con hãy bấm chọn 1 Tên nhân vật ở hàng trên hoặc dưới trước, rồi bấm vào điểm chạm trên tranh nhé!");
            }
            return;
          }
          Object.keys(matches).forEach(k => { if (matches[k] === selectedNameId) delete matches[k]; });
          matches[qid] = selectedNameId;
          history.push(qid);
          selectedNameId = null;
          if (onChange) onChange({ ...matches });
          draw();
        };
      });

      containerEl.querySelector("#sc-undo").onclick = () => {
        const last = history.pop();
        if (last) {
          delete matches[last];
          if (onChange) onChange({ ...matches });
          draw();
        }
      };

      containerEl.querySelector("#sc-clear").onclick = () => {
        Object.keys(matches).forEach(k => delete matches[k]);
        history.length = 0;
        selectedNameId = null;
        if (onChange) onChange({ ...matches });
        draw();
      };
    }

    function renderNameChip(n) {
      const isUsed = Object.values(matches).includes(n.id) || hotspots.some(h => h.isExample && h.exampleName === n.id);
      const isActive = selectedNameId === n.id;
      return `<button type="button" class="name-chip-btn ${isActive ? "active" : isUsed ? "used" : ""}" data-nid="${n.id}">${n.label}</button>`;
    }

    draw();
  }

  /**
   * Listening Part 4: Ảnh 2D nét đen nền trắng + Bảng màu + Điểm chạm tô màu (x%, y%)
   */
  function mountPart4Scene(containerEl, sceneKey, idPrefix, savedColours, checkState, hideHints, onChange) {
    const cfg = window.SCENE_HOTSPOTS[sceneKey] || window.SCENE_HOTSPOTS.livingroom_L_p4;
    const hotspots = (cfg.hotspots || []).map((h, idx) => ({
      ...h,
      qid: h.isExample ? h.id : (idPrefix ? `${idPrefix}_${idx}` : h.id)
    }));

    const colours = { ...(savedColours || {}) };
    let activeColor = PALETTE_COLORS[0];
    let imgMissing = false;

    function draw() {
      containerEl.innerHTML = `
        <div class="scene-box">
          <div class="svg-toolbar">
            <span class="svg-guide">🎨 Chọn màu ở bảng bên dưới → bấm trực tiếp vào <b>điểm chạm đồ vật trên tranh</b> để tô màu!</span>
            <button type="button" class="btn btn-outline btn-xs" id="sc4-clear">🗑 Xóa hết màu</button>
          </div>

          <div class="palette-bar">
            ${PALETTE_COLORS.map(c => `
              <button type="button" class="pal-btn ${activeColor.id === c.id ? "active" : ""}" data-cid="${c.id}">
                <span class="pal-dot" style="background:${c.hex};"></span>
                <span>${c.id === "white" ? "Tẩy" : c.id}</span>
              </button>
            `).join("")}
          </div>

          <div class="scene-stage scene-stage-bw">
            ${imgMissing ? `
              <div class="scene-placeholder">
                <div class="ph-icon">🎨</div>
                <div><b>Chưa có ảnh tô màu 2D:</b> <code>${cfg.image}</code></div>
                <div class="muted">Xem prompt tạo ảnh nét đen nền trắng trong <code>IMAGE_PROMPTS.md</code> rồi lưu vào <code>images/scenes/</code>. Bé vẫn có thể bấm các ô tô màu bên dưới!</div>
              </div>
            ` : `<img src="${cfg.image}" alt="${cfg.title}" class="scene-bg-img" id="sc4-bg-img">`}

            ${hotspots.map((h, i) => {
              const curCol = h.isExample ? h.exampleColor : (colours[h.qid] || "");
              const fillHex = curCol ? colorHex(curCol) : "#ffffff";
              const st = checkState && checkState[h.qid];
              const cls = st === "correct" ? "hs-ok" : st === "wrong" ? "hs-err" : "";
              return `
                <button type="button" class="colour-pin ${cls} ${h.isExample ? "hs-example" : ""}"
                  data-qid="${h.qid}" style="left:${h.x}%;top:${h.y}%;background:${fillHex};" title="${hideHints ? `Vị trí ${i}` : h.label}">
                  <span class="cp-num">${h.isExample ? "Ví dụ" : `#${i}`}</span>
                  ${!hideHints ? `<span class="cp-lbl">${h.label}</span>` : ""}
                  ${curCol ? `<span class="cp-col">${curCol}</span>` : ""}
                </button>
              `;
            }).join("")}
          </div>
        </div>
      `;

      const bgImg = containerEl.querySelector("#sc4-bg-img");
      if (bgImg) {
        bgImg.onerror = () => {
          imgMissing = true;
          draw();
        };
      }

      containerEl.querySelectorAll(".pal-btn").forEach(btn => {
        btn.onclick = () => {
          activeColor = PALETTE_COLORS.find(c => c.id === btn.dataset.cid) || PALETTE_COLORS[0];
          draw();
        };
      });

      containerEl.querySelectorAll(".colour-pin").forEach(btn => {
        btn.onclick = () => {
          if (btn.classList.contains("hs-example")) return;
          const qid = btn.dataset.qid;
          if (activeColor.id === "white") delete colours[qid];
          else colours[qid] = activeColor.id;
          if (onChange) onChange({ ...colours });
          draw();
        };
      });

      containerEl.querySelector("#sc4-clear").onclick = () => {
        Object.keys(colours).forEach(k => delete colours[k]);
        if (onChange) onChange({ ...colours });
        draw();
      };
    }

    draw();
  }

  /**
   * Ảnh minh họa 2D đơn giản cho Reading & Writing / Speaking (hiện placeholder gọn nếu chưa tạo ảnh)
   */
  function renderSceneImageBox(imagePath, caption) {
    if (!imagePath) return "";
    return `
      <div class="rw-scene-wrap">
        <img src="${imagePath}" alt="${caption || ""}" class="rw-scene-img"
          onerror="this.outerHTML='<div class=\\'scene-placeholder-sm\\'>🖼️ Khung ảnh 2D: <code>${imagePath}</code> (Xem <code>IMAGE_PROMPTS.md</code>)</div>'">
        ${caption ? `<div class="muted" style="text-align:center;margin-top:6px;">${caption}</div>` : ""}
      </div>
    `;
  }

  return {
    PALETTE_COLORS,
    mountPart1Scene,
    mountPart4Scene,
    renderSceneImageBox
  };
})();
